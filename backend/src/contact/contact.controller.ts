import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { ContactService } from './contact.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('Contact')
@Controller('contact')
export class ContactController {
  constructor(private service: ContactService) {}

  @Post() create(@Body() dto: any) { return this.service.create(dto); }

  @ApiBearerAuth() @UseGuards(JwtAuthGuard)
  @Get() findAll() { return this.service.findAll(); }

  @ApiBearerAuth() @UseGuards(JwtAuthGuard)
  @Get('unread-count') countUnread() { return this.service.countUnread(); }

  @ApiBearerAuth() @UseGuards(JwtAuthGuard)
  @Put(':id/read') markRead(@Param('id') id: string) { return this.service.markRead(id); }

  @ApiBearerAuth() @UseGuards(JwtAuthGuard)
  @Delete(':id') remove(@Param('id') id: string) { return this.service.remove(id); }
}
