import mongoose from 'mongoose';

export interface UserDoc extends mongoose.Document {
    email: String,
    password: String,
};

export interface userModel extends mongoose.Model<UserDoc> {};