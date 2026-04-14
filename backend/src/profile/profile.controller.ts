// ─── profile.controller.ts ────────────────────────────────────────────────────
import { Controller, Get, Put, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { ProfileService } from './profile.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('Profile')
@Controller('profile')
export class ProfileController {
  constructor(private service: ProfileService) {}
  @Get() get() { return this.service.get(); }
  @ApiBearerAuth() @UseGuards(JwtAuthGuard)
  @Put() update(@Body() dto: any) { return this.service.update(dto); }
}
