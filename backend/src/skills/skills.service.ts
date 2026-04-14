// ─── skills.service.ts ────────────────────────────────────────────────────────
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Skill, SkillDocument } from './skill.schema';

@Injectable()
export class SkillsService {
  constructor(@InjectModel(Skill.name) private model: Model<SkillDocument>) {}
  findAll() { return this.model.find().sort({ category: 1, order: 1 }); }
  create(dto: Partial<Skill>) { return this.model.create(dto); }
  async update(id: string, dto: Partial<Skill>) {
    const doc = await this.model.findByIdAndUpdate(id, dto, { new: true });
    if (!doc) throw new NotFoundException();
    return doc;
  }
  async remove(id: string) {
    const doc = await this.model.findByIdAndDelete(id);
    if (!doc) throw new NotFoundException();
    return { message: 'Skill supprimé' };
  }
}
