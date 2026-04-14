import { Injectable, UnauthorizedException, OnModuleInit } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcryptjs';
import { User, UserDocument } from './user.schema';

@Injectable()
export class AuthService implements OnModuleInit {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    private jwtService: JwtService,
  ) {}

  // Crée l'admin par défaut si aucun utilisateur n'existe
  async onModuleInit() {
    const count = await this.userModel.countDocuments();
    if (count === 0) {
      const hashed = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'Admin123!', 10);
      await this.userModel.create({
        email: process.env.ADMIN_EMAIL || 'admin@portfolio.com',
        password: hashed,
      });
      console.log('✅ Compte admin créé:', process.env.ADMIN_EMAIL || 'admin@portfolio.com');
    }
  }

  async validateUser(email: string, password: string): Promise<UserDocument | null> {
    const user = await this.userModel.findOne({ email });
    if (!user) return null;
    const valid = await bcrypt.compare(password, user.password);
    return valid ? user : null;
  }

  async login(email: string, password: string) {
    const user = await this.validateUser(email, password);
    if (!user) throw new UnauthorizedException('Email ou mot de passe incorrect');
    const payload = { sub: user._id, email: user.email, role: user.role };
    return {
      access_token: this.jwtService.sign(payload),
      user: { email: user.email, role: user.role },
    };
  }

  async changePassword(userId: string, oldPassword: string, newPassword: string) {
    const user = await this.userModel.findById(userId);
    if (!user) throw new UnauthorizedException();
    const valid = await bcrypt.compare(oldPassword, user.password);
    if (!valid) throw new UnauthorizedException('Ancien mot de passe incorrect');
    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();
    return { message: 'Mot de passe mis à jour' };
  }
}
