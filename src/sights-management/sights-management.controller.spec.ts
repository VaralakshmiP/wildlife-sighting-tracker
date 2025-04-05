import { Test, TestingModule } from '@nestjs/testing';
import { SightsManagementController } from './sights-management.controller';
import { SightsManagementService } from './sights-management.service';

describe('SightsManagementController', () => {
  let controller: SightsManagementController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SightsManagementController],
      providers: [SightsManagementService],
    }).compile();

    controller = module.get<SightsManagementController>(SightsManagementController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
