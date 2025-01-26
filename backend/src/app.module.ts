import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { AppResolver } from './app.resolver';
import { AppService } from './app.service';
import { AlertsService } from './alerts/alerts.service';
import { AlertsResolver } from './alerts/alerts.resolver';
import { PrismaService } from 'prisma/prisma.service';
import { SyncService } from './sync/sync.service';
import { ScheduleModule } from '@nestjs/schedule';

@Module({
  imports: [
    ScheduleModule.forRoot(), // Enable scheduling
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: './src/schema.graphql', // Auto-generate schema
    }),
  ],
  controllers: [],
  providers: [
    AppService,
    AppResolver,
    AlertsService,
    AlertsResolver,
    PrismaService,
    SyncService, // Add PrismaService to the providers
  ],
})
export class AppModule {}
