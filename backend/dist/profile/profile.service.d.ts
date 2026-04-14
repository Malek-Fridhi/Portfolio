import { Model } from 'mongoose';
import { Profile, ProfileDocument } from './profile.schema';
export declare class ProfileService {
    private model;
    constructor(model: Model<ProfileDocument>);
    get(): Promise<import("mongoose").Document<unknown, {}, ProfileDocument, {}, {}> & Profile & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    update(dto: Partial<Profile>): Promise<import("mongoose").Document<unknown, {}, ProfileDocument, {}, {}> & Profile & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
}
