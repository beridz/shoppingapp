import * as dotenv from 'dotenv';
dotenv.config();

import express, { type Application } from 'express';
import cors from "cors";
import cookieSession from 'cookie-session';
import mongoose from 'mongoose';
import { currentUser, errorHandler } from '@shoppingapp.org/common';
import { authRouters } from './auth/auth.routers.js';
import { sellerRouters } from './seller/seller.routers.js';

export class AppModule {
    constructor(public app: Application) {
        app.set('trust proxy', true);

        app.use(cors({
            origin: "*",
            credentials: true,
            optionsSuccessStatus: 200
        }));

        app.use(express.urlencoded({ extended: false }));  
        app.use(express.json());

        app.use(cookieSession({
        signed: false,
        secure: false,
        }));

       

        Object.setPrototypeOf(this, AppModule.prototype);
    };

    async start() {
        if(!process.env.MONGO_URI) {
            throw new Error('mongo_uri must be defined');
        };

        if(!process.env.JWT_KEY) {
            throw new Error('mongo_uri must be defined');
        };

        try {
    // 🔹 Explicitly pass the dbName option to override any hidden environment defaults
    await mongoose.connect(process.env.MONGO_URI!, {
        dbName: 'shopping-app-sandbox' 
    });
    console.log("=== CONNECTED TO SANDBOX DATABASE ===");
    // await mongoose.connection.db.dropCollection('users');  
    } catch (err) {
        console.error("=== MONGO CONNECTION FAILED ===");
        throw new Error('Database connection error');
    }
    this.app.use(currentUser(process.env.JWT_KEY!));
    this.app.use(authRouters);
    this.app.use(sellerRouters);
    this.app.use(errorHandler);
    this.app.listen(4000, () => console.log('OK! port: 4000'))
        };
  
};
