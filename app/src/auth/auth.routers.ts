import { Router, type Request, type Response, type NextFunction } from "express";
import { authService } from "./auth.service.js";
import { currentUser } from "@shoppingapp.org/common";

const router = Router();

router.post('/signup', async (req: Request, res: Response, next: NextFunction) => {
    const { email, password } = req.body;
    const jwt = await authService.signup({ email, password }, next);

    // 🔹 Stop execution if an error occurred in the service layer
    if (!jwt) {
        return;
    }

    req.session = { jwt };
    res.status(201).send({ success: true });
});

router.post('/signin', async (req: Request, res: Response, next: NextFunction) => {
    const { email, password } = req.body; 
    const jwt = await authService.signin({ email, password }, next);

    // 🔹 Stop execution if an error occurred in the service layer
    if (!jwt) {
        return;
    }

    req.session = { jwt };
    res.status(200).send({ success: true }); // Changed to 200 for successful sign-in
});

router.get('/current-user', currentUser(process.env.JWT_KEY!), async (req: Request, res: Response, next: NextFunction) => {
    res.status(200).send({ currentUser: req.currentUser || null });
});

export { router as authRouters };