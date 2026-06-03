import mongoose from 'mongoose';

export interface UserDoc extends mongoose.Document {
    email: String,
    password: String,
};

export interface UserModel extends mongoose.Model<UserDoc> {};