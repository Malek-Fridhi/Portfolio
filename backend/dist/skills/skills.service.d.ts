import { Model } from 'mongoose';
import { Skill, SkillDocument } from './skill.schema';
export declare class SkillsService {
    private model;
    constructor(model: Model<SkillDocument>);
    findAll(): import("mongoose").Query<(import("mongoose").Document<unknown, {}, SkillDocument, {}, {}> & Skill & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[], import("mongoose").Document<unknown, {}, SkillDocument, {}, {}> & Skill & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, {}, SkillDocument, "find", {}>;
    create(dto: Partial<Skill>): Promise<import("mongoose").Document<unknown, {}, SkillDocument, {}, {}> & Skill & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    update(id: string, dto: Partial<Skill>): Promise<import("mongoose").Document<unknown, {}, SkillDocument, {}, {}> & Skill & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
