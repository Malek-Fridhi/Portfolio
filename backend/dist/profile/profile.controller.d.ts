import { ProfileService } from './profile.service';
export declare class ProfileController {
    private service;
    constructor(service: ProfileService);
    get(): Promise<import("mongoose").Document<unknown, {}, import("./profile.schema").ProfileDocument, {}, {}> & import("./profile.schema").Profile & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    update(dto: any): Promise<import("mongoose").Document<unknown, {}, import("./profile.schema").ProfileDocument, {}, {}> & import("./profile.schema").Profile & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
}
