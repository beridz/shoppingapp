import type { JwtPayload } from "@shoppingapp.org/common";
import multer from "multer";
import { AppModule } from "./module.js";
import express, { type Application } from 'express';

declare global {
    namespace Express {
interface  Request{
            currentUser?: JwtPayload,
            uploaderError?: Error,
            files?: Express.Multer.File[] | { [fieldname: string]: Express.Multer.File[] };

    }
}
};


const bootstrap = () => {
    const app = new AppModule(express());

    app.start()
};

bootstrap()