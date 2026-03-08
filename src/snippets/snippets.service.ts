import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Snippet } from './schemas/snippet.schema';

@Injectable()
export class SnippetsService {
  constructor(
    @InjectModel(Snippet.name) private snippetModel: Model<Snippet>,
  ) {}

  async findAll(query?: string): Promise<Snippet[]> {
    if (!query) {
      return this.snippetModel.find().exec();
    }

    return this.snippetModel.find({
      $or: [
        { title: { $regex: query, $options: 'i' } },
        { content: { $regex: query, $options: 'i' } },
      ],
    }).exec();
  }

  async create(data: any) {
    const snippet = new this.snippetModel(data);
    return snippet.save();
  }

  async update(id: string, data: any) {
    return this.snippetModel.findByIdAndUpdate(id, data, { new: true });
  }

  async findOne(id: string) {
    return this.snippetModel.findById(id);
  }

  async remove(id: string) {
    return this.snippetModel.findByIdAndDelete(id);
  }
}