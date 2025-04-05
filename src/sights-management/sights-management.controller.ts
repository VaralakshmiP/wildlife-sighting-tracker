import { Controller, Get, Post, Body, Patch, Param, Delete, Put } from '@nestjs/common';
import { SightsManagementService } from './sights-management.service';
import { SightsManagementDto } from './dto/sights-management.dto';

@Controller('sightings')
export class SightsManagementController {
  constructor(private readonly sightsManagementService: SightsManagementService) {}

  @Post()
  async create(@Body() wildLifeSighting: SightsManagementDto) {
    return await this.sightsManagementService.create(wildLifeSighting);
  }

  @Get()
  async findAll() {
    return await this.sightsManagementService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return await this.sightsManagementService.findOne(id.toString());
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() updateSightsManagementDto: SightsManagementDto) {
    return await this.sightsManagementService.update(id.toString(), updateSightsManagementDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return await this.sightsManagementService.remove(id.toString());
  }

  @Get('stats/species')
  async getSpeciesCount() {
    return await this.sightsManagementService.getSpeciesCount();
  }

  @Get('stats/location')
  async getLocationCount() {
    return await this.sightsManagementService.getLocationCount();
  }

  @Get('stats/top')
  async getTopSpecies() {
    return await this.sightsManagementService.getTopSpecies();
  }

}
