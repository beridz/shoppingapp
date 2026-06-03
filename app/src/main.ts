import { AppModule } from "./module.js";
import express, { type Application } from 'express';

const bootstrap = () => {
    const app = new AppModule(express());

    app.start()
};

bootstrap()