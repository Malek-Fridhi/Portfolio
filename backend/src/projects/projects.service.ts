// ─── projects.service.ts ──────────────────────────────────────────────────────
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Project, ProjectDocument } from './project.schema';

@Injectable()
export class ProjectsService {
  constructor(@InjectModel(Project.name) private model: Model<ProjectDocument>) {}

  findAll() { return this.model.find().sort({ order: 1, createdAt: -1 }); }
  findFeatured() { return this.model.find({ featured: true }).sort({ order: 1 }); }

  async findOne(id: string) {
    const doc = await this.model.findById(id);
    if (!doc) throw new NotFoundException('Projet non trouvé');
    return doc;
  }

  create(dto: Partial<Project>) { return this.model.create(dto); }

  async update(id: string, dto: Partial<Project>) {
    const doc = await this.model.findByIdAndUpdate(id, dto, { new: true });
    if (!doc) throw new NotFoundException('Projet non trouvé');
    return doc;
  }

  async remove(id: string) {
    const doc = await this.model.findByIdAndDelete(id);
    if (!doc) throw new NotFoundException('Projet non trouvé');
    return { message: 'Projet supprimé' };
  }
}
