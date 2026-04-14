import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Contact, ContactDocument } from './contact.schema';

@Injectable()
export class ContactService {
  constructor(@InjectModel(Contact.name) private model: Model<ContactDocument>) {}

  create(dto: Partial<Contact>) { return this.model.create(dto); }
  findAll() { return this.model.find().sort({ createdAt: -1 }); }
  markRead(id: string) { return this.model.findByIdAndUpdate(id, { read: true }, { new: true }); }
  remove(id: string) { return this.model.findByIdAndDelete(id); }
  countUnread() { return this.model.countDocuments({ read: false }); }
}
