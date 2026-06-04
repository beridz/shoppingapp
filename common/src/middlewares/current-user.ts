import { Response, Request, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
declare global {
interface  Req extends Request{
            session?: any,
            currentUser?: any,
            uploaderError?: Error
    }
};

export const currentUser = (jwt_key: string) => {
return(req: Req, res: Response, next: NextFunction) => {
    if (!req.session?.jwt) {
        return next()
    };

    try {
        const payload = (jwt.verify(req.session?.jwt, process.env.JWT_KEY!));
        req.currentUser = payload;
    } catch(err) {
        return next(err);
    };

    next();

}};