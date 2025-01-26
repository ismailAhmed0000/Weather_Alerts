import { InputType, Field } from '@nestjs/graphql';

@InputType()
export class CreateAlertInput {
  @Field()
  headline: string;

  @Field()
  description: string;

  @Field()
  category: string;

  @Field()
  event: string;

  @Field()
  alertType: string;

  @Field()
  onset: Date;

  @Field()
  expire: Date;
}
