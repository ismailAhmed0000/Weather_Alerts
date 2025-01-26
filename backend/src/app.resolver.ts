import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { AppService } from './app.service';
import { CreateAlertInput } from './alerts/dto/create-alert.input';
import { Alert } from './alerts/entities/alert.entity';

@Resolver(() => Alert)
export class AppResolver {
  constructor(private readonly appService: AppService) {}

  @Mutation(() => Alert)
  async createAlert(@Args('data') data: CreateAlertInput) {
    return this.appService.createAlert(data);
  }

  @Query(() => [Alert])
  async findAllAlerts() {
    return this.appService.findAllAlerts();
  }

  @Query(() => Alert, { nullable: true })
  async findAlertById(@Args('id') id: string) {
    return this.appService.findAlertById(id);
  }

  @Mutation(() => Alert)
  async updateAlert(
    @Args('id') id: string,
    @Args('data') data: CreateAlertInput,
  ) {
    return this.appService.updateAlert(id, data);
  }

  @Mutation(() => Boolean)
  async deleteAlert(@Args('id') id: string) {
    await this.appService.deleteAlert(id);
    return true;
  }
}
