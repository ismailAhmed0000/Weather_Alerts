import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class AppService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Create a new alert
   * @param data Prisma.AlertCreateInput
   * @returns Created Alert
   */
  async createAlert(data: Prisma.AlertCreateInput) {
    return this.prisma.alert.create({ data });
  }

  /**
   * Fetch all alerts
   * @returns List of Alerts
   */
  async findAllAlerts() {
    return this.prisma.alert.findMany();
  }

  /**
   * Fetch a single alert by ID
   * @param id string
   * @returns Single Alert or null
   */
  async findAlertById(id: string) {
    return this.prisma.alert.findUnique({ where: { id } });
  }

  /**
   * Update an alert
   * @param id string
   * @param data Prisma.AlertUpdateInput
   * @returns Updated Alert
   */
  async updateAlert(id: string, data: Prisma.AlertUpdateInput) {
    return this.prisma.alert.update({ where: { id }, data });
  }

  /**
   * Delete an alert
   * @param id string
   * @returns Deleted Alert
   */
  async deleteAlert(id: string) {
    return this.prisma.alert.delete({ where: { id } });
  }
}
