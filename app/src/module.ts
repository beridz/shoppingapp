import * as dotenv from 'dotenv';
dotenv.config();
console.log("NODE IS LOOKING FOR .ENV HERE:", process.cwd());

import express, { type Application } from 'express';
import cors from "cors";
import cookieSession from 'cookie-session';
import mongoose from 'mongoose';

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
    };

    async start() {
        if(!process.env.MONGO_URI) {
            throw new Error('mongo_uri must be defined');
        };

        if(!process.env.JWT_KEY) {
            throw new Error('mongo_uri must be defined');
        };

        try{
            await mongoose.connect(process.env.MONGO_URI)
        } catch (err) {
  console.error("=== MONGO CONNECTION FAILED ===");
  console.error(err); // 👈 This line tells us exactly what went wrong
  console.error("===============================");
  throw new Error('Database connection error');
        }

        this.app.listen(4000, () => console.log('OK! port: 4000'))
    };
};
