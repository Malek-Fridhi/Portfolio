// ─── skills.controller.ts ─────────────────────────────────────────────────────
import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { SkillsService } from './skills.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('Skills')
@Controller('skills')
export class SkillsController {
  constructor(private service: SkillsService) {}
  @Get() findAll() { return this.service.findAll(); }
  @ApiBearerAuth() @UseGuards(JwtAuthGuard)
  @Post() create(@Body() dto: any) { return this.service.create(dto); }
  @ApiBearerAuth() @UseGuards(JwtAuthGuard)
  @Put(':id') update(@Param('id') id: string, @Body() dto: any) { return this.service.update(id, dto); }
  @ApiBearerAuth() @UseGuards(JwtAuthGuard)
  @Delete(':id') remove(@Param('id') id: string) { return this.service.remove(id); }
}

// ─── skills.module.ts ─────────────────────────────────────────────────────────
// (fichier séparé en pratique)
