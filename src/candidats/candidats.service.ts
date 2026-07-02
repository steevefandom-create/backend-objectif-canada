import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { CreateCandidatDto } from './dto/create-candidat.dto';
import { UpdateCandidatDto } from './dto/update-candidat.dto';
import { Candidat, CandidatDocument } from './entities/candidat.entity';

@Injectable()
export class CandidatsService {

  constructor(
    @InjectModel(Candidat.name)
    private candidatModel: Model<CandidatDocument>,
  ) {}

  create(createCandidatDto: CreateCandidatDto) {
    const candidat = new this.candidatModel(createCandidatDto);
    return candidat.save();
  }

  findAll() {
    return this.candidatModel.find();
  }

  findOne(id: string) {
    return this.candidatModel.findById(id);
  }

  update(id: string, updateCandidatDto: UpdateCandidatDto) {
    return this.candidatModel.findByIdAndUpdate(id, updateCandidatDto, {
      new: true,
    });
  }

  remove(id: string) {
    return this.candidatModel.findByIdAndDelete(id);
  }
}