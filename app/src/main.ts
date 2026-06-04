import type { JwtPayload } from "@shoppingapp.org/common";
import { AppModule } from "./module.js";
import express, { type Application } from 'express';

declare global {
    namespace Express {
interface  Request{
            currentUser?: JwtPayload
    }
}
};


const bootstrap = () => {
    const app = new AppModule(express());

    app.start()
};

bootstrap()