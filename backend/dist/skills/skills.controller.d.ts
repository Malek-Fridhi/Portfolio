import { SkillsService } from './skills.service';
export declare class SkillsController {
    private service;
    constructor(service: SkillsService);
    findAll(): import("mongoose").Query<(import("mongoose").Document<unknown, {}, import("./skill.schema").SkillDocument, {}, {}> & import("./skill.schema").Skill & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[], import("mongoose").Document<unknown, {}, import("./skill.schema").SkillDocument, {}, {}> & import("./skill.schema").Skill & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, {}, import("./skill.schema").SkillDocument, "find", {}>;
    create(dto: any): Promise<import("mongoose").Document<unknown, {}, import("./skill.schema").SkillDocument, {}, {}> & import("./skill.schema").Skill & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    update(id: string, dto: any): Promise<import("mongoose").Document<unknown, {}, import("./skill.schema").SkillDocument, {}, {}> & import("./skill.schema").Skill & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
