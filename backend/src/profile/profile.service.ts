// ─── profile.service.ts ───────────────────────────────────────────────────────
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Profile, ProfileDocument } from './profile.schema';

@Injectable()
export class ProfileService {
  constructor(@InjectModel(Profile.name) private model: Model<ProfileDocument>) {}

  async get() {
    let profile = await this.model.findOne();
    if (!profile) profile = await this.model.create({});
    return profile;
  }

  async update(dto: Partial<Profile>) {
    let profile = await this.model.findOne();
    if (!profile) profile = await this.model.create(dto);
    else Object.assign(profile, dto) && await profile.save();
    return profile;
  }
}
