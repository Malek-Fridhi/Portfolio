// ─── skill.schema.ts ──────────────────────────────────────────────────────────
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type SkillDocument = Skill & Document;

@Schema({ timestamps: true })
export class Skill {
  @Prop({ required: true }) name: string;
  @Prop({ required: true }) category: string; // Frontend, Backend, DevOps, etc.
  @Prop({ min: 0, max: 100, default: 80 }) level: number;
  @Prop() icon: string; // nom d'icône ou URL
  @Prop({ default: 0 }) order: number;
}

export const SkillSchema = SchemaFactory.createForClass(Skill);
