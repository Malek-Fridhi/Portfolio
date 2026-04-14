import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { ProjectsService } from './projects.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('Projects')
@Controller('projects')
export class ProjectsController {
  constructor(private service: ProjectsService) {}

  @Get() findAll() { return this.service.findAll(); }
  @Get('featured') findFeatured() { return this.service.findFeatured(); }
  @Get(':id') findOne(@Param('id') id: string) { return this.service.findOne(id); }

  @ApiBearerAuth() @UseGuards(JwtAuthGuard)
  @Post() create(@Body() dto: any) { return this.service.create(dto); }

  @ApiBearerAuth() @UseGuards(JwtAuthGuard)
  @Put(':id') update(@Param('id') id: string, @Body() dto: any) { return this.service.update(id, dto); }

  @ApiBearerAuth() @UseGuards(JwtAuthGuard)
  @Delete(':id') remove(@Param('id') id: string) { return this.service.remove(id); }
}
