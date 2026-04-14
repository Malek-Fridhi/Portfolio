"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const bcrypt = require("bcryptjs");
const user_schema_1 = require("./user.schema");
let AuthService = class AuthService {
    constructor(userModel, jwtService) {
        this.userModel = userModel;
        this.jwtService = jwtService;
    }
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
    async validateUser(email, password) {
        const user = await this.userModel.findOne({ email });
        if (!user)
            return null;
        const valid = await bcrypt.compare(password, user.password);
        return valid ? user : null;
    }
    async login(email, password) {
        const user = await this.validateUser(email, password);
        if (!user)
            throw new common_1.UnauthorizedException('Email ou mot de passe incorrect');
        const payload = { sub: user._id, email: user.email, role: user.role };
        return {
            access_token: this.jwtService.sign(payload),
            user: { email: user.email, role: user.role },
        };
    }
    async changePassword(userId, oldPassword, newPassword) {
        const user = await this.userModel.findById(userId);
        if (!user)
            throw new common_1.UnauthorizedException();
        const valid = await bcrypt.compare(oldPassword, user.password);
        if (!valid)
            throw new common_1.UnauthorizedException('Ancien mot de passe incorrect');
        user.password = await bcrypt.hash(newPassword, 10);
        await user.save();
        return { message: 'Mot de passe mis à jour' };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map