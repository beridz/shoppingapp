import type { NextFunction } from "express";
import type { AuthDto } from "./dtos/auth.dto.js";
import { userService, type UserService } from "./user/user.service.js";
import { AuthenticationService, BadRequestError } from "@shoppingapp.org/common";

export class AuthService {
    constructor(
        public userService: UserService,
        public authenticationService: AuthenticationService
    ) { };

    async signup(createUserDto: AuthDto, errCallBack: NextFunction) {
        const existingUser = await this.userService.findOneByEmail(createUserDto.email);
        if (existingUser) {
            errCallBack(new BadRequestError('A user with the same email already exists'));
            return null; // 🔹 Stop and return null
        }

        const newUser = await this.userService.create(createUserDto);

        const jwt = this.authenticationService.generateJwt(
            { email: createUserDto.email, userId: newUser.id }, 
            process.env.JWT_KEY!
        );
        return jwt;
    };

    async signin(siginDto: AuthDto, errCallBack: NextFunction ) {
    const user = await this.userService.findOneByEmail(siginDto.email);
    if(!user) { 
        errCallBack(new BadRequestError('Wrong credentials'));
        return null;
    }

    try {
        // 🔹 Catching structural formatting crashes gracefully
        const samePwd = await this.authenticationService.pwdCompare(user.password as string, siginDto.password);
        if(!samePwd) {
            errCallBack(new BadRequestError('Wrong credentials'));
            return null;
        }
    } catch (error) {
        console.log(`⚠️ Bad data structure format found for user: ${user.email}`);
        errCallBack(new BadRequestError('Wrong credentials'));
        return null;
    }

    const jwt = this.authenticationService.generateJwt({ email: user.email as string, userId: user.id }, process.env.JWT_KEY!);
    return jwt;
};
};

export const authService = new AuthService(userService, new AuthenticationService());