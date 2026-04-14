import { Model } from 'mongoose';
import { Project, ProjectDocument } from './project.schema';
export declare class ProjectsService {
    private model;
    constructor(model: Model<ProjectDocument>);
    findAll(): import("mongoose").Query<(import("mongoose").Document<unknown, {}, ProjectDocument, {}, {}> & Project & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[], import("mongoose").Document<unknown, {}, ProjectDocument, {}, {}> & Project & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, {}, ProjectDocument, "find", {}>;
    findFeatured(): import("mongoose").Query<(import("mongoose").Document<unknown, {}, ProjectDocument, {}, {}> & Project & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[], import("mongoose").Document<unknown, {}, ProjectDocument, {}, {}> & Project & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, {}, ProjectDocument, "find", {}>;
    findOne(id: string): Promise<import("mongoose").Document<unknown, {}, ProjectDocument, {}, {}> & Project & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    create(dto: Partial<Project>): Promise<import("mongoose").Document<unknown, {}, ProjectDocument, {}, {}> & Project & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    update(id: string, dto: Partial<Project>): Promise<import("mongoose").Document<unknown, {}, ProjectDocument, {}, {}> & Project & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
