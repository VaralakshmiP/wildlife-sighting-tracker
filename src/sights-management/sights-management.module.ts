import { Module } from '@nestjs/common';
import { SightsManagementService } from './sights-management.service';
import { SightsManagementController } from './sights-management.controller';
import { SightsManagement, SightsManagementSchema } from './entities/sights-management.entity';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    MongooseModule.forFeature([{name: SightsManagement.name, schema: SightsManagementSchema}])
  ],
  controllers: [SightsManagementController],
  providers: [SightsManagementService],
})
export class SightsManagementModule {}
