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
exports.ProjectsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const project_schema_1 = require("./project.schema");
let ProjectsService = class ProjectsService {
    constructor(model) {
        this.model = model;
    }
    findAll() { return this.model.find().sort({ order: 1, createdAt: -1 }); }
    findFeatured() { return this.model.find({ featured: true }).sort({ order: 1 }); }
    async findOne(id) {
        const doc = await this.model.findById(id);
        if (!doc)
            throw new common_1.NotFoundException('Projet non trouvé');
        return doc;
    }
    create(dto) { return this.model.create(dto); }
    async update(id, dto) {
        const doc = await this.model.findByIdAndUpdate(id, dto, { new: true });
        if (!doc)
            throw new common_1.NotFoundException('Projet non trouvé');
        return doc;
    }
    async remove(id) {
        const doc = await this.model.findByIdAndDelete(id);
        if (!doc)
            throw new common_1.NotFoundException('Projet non trouvé');
        return { message: 'Projet supprimé' };
    }
};
exports.ProjectsService = ProjectsService;
exports.ProjectsService = ProjectsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(project_schema_1.Project.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], ProjectsService);
//# sourceMappingURL=projects.service.js.map