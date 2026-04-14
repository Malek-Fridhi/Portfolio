// ─── profile.schema.ts ────────────────────────────────────────────────────────
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ProfileDocument = Profile & Document;

@Schema({ timestamps: true })
export class Profile {
  @Prop({ default: 'Mon Portfolio' }) name: string;
  @Prop({ default: 'Ingénieur Informatique' }) title: string;
  @Prop({ default: '' }) bio: string;
  @Prop({ default: '' }) location: string;
  @Prop({ default: '' }) email: string;
  @Prop({ default: '' }) phone: string;
  @Prop({ default: '' }) avatarUrl: string;
  @Prop({ default: '' }) cvUrl: string;
  @Prop({ default: '' }) github: string;
  @Prop({ default: '' }) linkedin: string;
  @Prop({ default: '' }) twitter: string;
  @Prop({ default: '' }) website: string;
  @Prop([String]) technologies: string[];
  @Prop({ default: 0 }) yearsOfExperience: number;
}

export const ProfileSchema = SchemaFactory.createForClass(Profile);
