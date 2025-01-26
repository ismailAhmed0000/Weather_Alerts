import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import * as Parser from 'rss-parser';
import { AlertsService } from 'src/alerts/alerts.service';

@Injectable()
export class SyncService {
  private readonly logger = new Logger(SyncService.name);
  private parser = new Parser();

  constructor(private readonly alertsService: AlertsService) {}

  @Cron('*/15 * * * *') // Run every 15 minutes
  async syncAlerts() {
    this.logger.log('Synchronizing alerts...');
    const feed = await this.parser.parseURL(
      'https://cap.meteorology.gov.mv/rss/alerts',
    );
    const alerts = feed.items.slice(0, 20).map((item) => ({
      headline: item.title,
      description: item.contentSnippet,
      category: item.category || 'N/A',
      event: item.title || 'N/A',
      alertType: 'Met Alert',
      onset: new Date(item.pubDate),
      expire: new Date(item.isoDate || item.pubDate),
    }));

    for (const alert of alerts) {
      await this.alertsService.create(alert).catch((err) => {
        if (err.code !== 'P2002') {
          this.logger.error(`Failed to insert alert: ${alert.headline}`, err);
        }
      });
    }

    this.logger.log('Synchronization complete.');
  }
}
