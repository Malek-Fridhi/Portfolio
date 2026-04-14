import { ContactService } from './contact.service';
export declare class ContactController {
    private service;
    constructor(service: ContactService);
    create(dto: any): Promise<import("mongoose").Document<unknown, {}, import("./contact.schema").ContactDocument, {}, {}> & import("./contact.schema").Contact & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    findAll(): import("mongoose").Query<(import("mongoose").Document<unknown, {}, import("./contact.schema").ContactDocument, {}, {}> & import("./contact.schema").Contact & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[], import("mongoose").Document<unknown, {}, import("./contact.schema").ContactDocument, {}, {}> & import("./contact.schema").Contact & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, {}, import("./contact.schema").ContactDocument, "find", {}>;
    countUnread(): import("mongoose").Query<number, import("mongoose").Document<unknown, {}, import("./contact.schema").ContactDocument, {}, {}> & import("./contact.schema").Contact & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, {}, import("./contact.schema").ContactDocument, "countDocuments", {}>;
    markRead(id: string): import("mongoose").Query<import("mongoose").Document<unknown, {}, import("./contact.schema").ContactDocument, {}, {}> & import("./contact.schema").Contact & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, import("mongoose").Document<unknown, {}, import("./contact.schema").ContactDocument, {}, {}> & import("./contact.schema").Contact & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, {}, import("./contact.schema").ContactDocument, "findOneAndUpdate", {}>;
    remove(id: string): import("mongoose").Query<import("mongoose").Document<unknown, {}, import("./contact.schema").ContactDocument, {}, {}> & import("./contact.schema").Contact & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, import("mongoose").Document<unknown, {}, import("./contact.schema").ContactDocument, {}, {}> & import("./contact.schema").Contact & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, {}, import("./contact.schema").ContactDocument, "findOneAndDelete", {}>;
}
