// ─── projects.schema.ts ───────────────────────────────────────────────────────
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ProjectDocument = Project & Document;

@Schema({ timestamps: true })
export class Project {
  @Prop({ required: true }) title: string;
  @Prop({ required: true }) description: string;
  @Prop() longDescription: string;
  @Prop() imageUrl: string;
  @Prop([String]) tags: string[];
  @Prop() githubUrl: string;
  @Prop() liveUrl: string;
  @Prop({ default: false }) featured: boolean;
  @Prop({ default: 0 }) order: number;
}

export const ProjectSchema = SchemaFactory.createForClass(Project);
