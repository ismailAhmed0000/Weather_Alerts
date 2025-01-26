import { ObjectType, Field } from '@nestjs/graphql';

@ObjectType()
export class Alert {
  @Field()
  id: string;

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

  @Field()
  acknowledged: boolean;
}
