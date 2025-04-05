import { Test, TestingModule } from '@nestjs/testing';
import { SightsManagementService } from './sights-management.service';

describe('SightsManagementService', () => {
  let service: SightsManagementService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SightsManagementService],
    }).compile();

    service = module.get<SightsManagementService>(SightsManagementService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
