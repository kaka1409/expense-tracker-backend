import { RegisterRequest } from "../types/RegisterRequest";
import { Response } from 'express';
import { 
    isRequired ,isEmail, match, minLength, 
    maxLength, isSpecialChars, isUpperCase 
} from "../utils/validation";

export const authService = {
    validateRegisterRequest: function (request: RegisterRequest, res: Response): boolean | Response {
        let isRequestValid = true;

        if (!isRequired(request.username)) 
            return res.status(400).json({
                status: 400,
                message: 'Username is required',
                data: {}
            });

        if (!isRequired(request.email)) 
            return res.status(400).json({
                status: 400,
                message: 'Email is required',
                data: {}
            });

        if (!isRequired(request.password)) 
            return res.status(400).json({
                status: 400,
                message: 'Password is required',
                data: {}
            });

        if (!isRequired(request.confirmPassword)) 
            return res.status(400).json({
                status: 400,
                message: 'Confirm password is required',
                data: {}
            });

        if (!isEmail(request.email)) 
            return res.status(400).json({
                status: 400,
                message: 'Invalid email format',
                data: {}
            });

        if (!minLength(request.password, 6)) 
            return res.status(400).json({
                status: 400,
                message: 'Password must be at least 8 characters long',
                data: {}
            });

        if (!maxLength(request.password, 20)) 
            return res.status(400).json({
                status: 400,
                message: 'Password must be at most 20 characters long',
                data: {}
            });

        if (!isSpecialChars(request.password)) 
            return res.status(400).json({
                status: 400,
                message: 'Password must contain at least one special character',
                data: {}
            });

        if (!isUpperCase(request.password)) 
            return res.status(400).json({
                status: 400,
                message: 'Password must contain at least one uppercase letter',
                data: {}
            });

        if (!match(request.password, request.confirmPassword)) 
            return res.status(400).json({
                status: 400,
                message: 'Passwords do not match',
                data: {}
            });

        return isRequestValid;
    },

    registerUser: async function () {

    }
};