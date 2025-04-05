import { Injectable } from '@nestjs/common';
import { SightsManagementDto } from './dto/sights-management.dto';
import { SightsManagement, SightsManagementDocument } from './entities/sights-management.entity';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class SightsManagementService {
  constructor(@InjectModel(SightsManagement.name) private readonly sightingModel: Model<SightsManagementDocument>) { }
  create(sighting: SightsManagementDto) {
    const newSighting = new this.sightingModel({
      ...sighting,
      timestamp : sighting.timestamp ?? new Date().toISOString(),
    });
    return newSighting.save();

  }

  findAll() {
    return this.sightingModel.find().exec();
  }

  findOne(id: string) {
    return this.sightingModel.findById(id).exec();
  }

  update(id: string, sight: SightsManagementDto) {
    return this.sightingModel.findByIdAndUpdate(id, sight, { new: true }).exec();
  }

  remove(id: string) {
    return this.sightingModel.findByIdAndDelete(id).exec();
  }

  getSpeciesCount() {
    return this.sightingModel.aggregate([
      {
        $group: {
          _id: "$species",
          count: { $sum: 1 }
        }
      },
      {
        $project: {
          species: "$_id",
          count: "$count",
        }
      }
    ]).exec();
  }

  getLocationCount() {
    return this.sightingModel.aggregate([
      {
        $group: {
          _id: "$location",
          count: { $sum: 1 }
        }
      },
      {
        $project: {
          location: "$_id",
          count: "$count",
        }
      }
    ]).exec();
  }

  getTopSpecies() {
    return this.sightingModel.aggregate([
      {
        $group: {
          _id: "$species",
          count: { $sum: 1 }
        }
      },
      {
        $sort: { count: -1 }
      },
      {
        $limit: 5
      },
      {
        $project: {
          species: "$_id",
          count: "$count",
        }
      }
    ]).exec();
  }
}
