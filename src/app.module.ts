import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SightsManagementModule } from './sights-management/sights-management.module';
import { MongooseModule } from '@nestjs/mongoose';
import * as dotenv from 'dotenv';

dotenv.config();
@Module({
  imports: [SightsManagementModule,
    MongooseModule.forRoot(process.env.MONGO_URI as string)
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
