import { Document } from 'mongoose';
export type ProfileDocument = Profile & Document;
export declare class Profile {
    name: string;
    title: string;
    bio: string;
    location: string;
    email: string;
    phone: string;
    avatarUrl: string;
    cvUrl: string;
    github: string;
    linkedin: string;
    twitter: string;
    website: string;
    technologies: string[];
    yearsOfExperience: number;
}
export declare const ProfileSchema: import("mongoose").Schema<Profile, import("mongoose").Model<Profile, any, any, any, Document<unknown, any, Profile, any, {}> & Profile & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Profile, Document<unknown, {}, import("mongoose").FlatRecord<Profile>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<Profile> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
