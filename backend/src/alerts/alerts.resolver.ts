import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { Alert } from './entities/alert.entity';
import { CreateAlertInput } from './dto/create-alert.input';
import { AlertsService } from './alerts.service';

@Resolver(() => Alert)
export class AlertsResolver {
  constructor(private readonly alertsService: AlertsService) {}

  // Query to fetch all alerts
  @Query(() => [Alert])
  async getAlerts(): Promise<Alert[]> {
    return this.alertsService.findAll(); // Call the service method to fetch alerts
  }

  // Mutation to create a new alert
  @Mutation(() => Alert)
  async createAlert(@Args('data') data: CreateAlertInput): Promise<Alert> {
    return this.alertsService.create(data); // Call the service method to create an alert
  }
}
