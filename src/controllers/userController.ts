import { Request, Response } from "express";
import { userService } from "../services/userService";

export const getUserInfo = async (req: Request & { userId?: string }, res: Response) => {
    const userId = req.userId!;
    const result = await userService.getUserInfo(userId);
    res.json({
        status: 200,
        message: 'User info fetched successfully',
        data: {
            user: {
                id: result?._id,
                username: result?.username,
                email: result?.email,
                avatarUrl: result?.avatarUrl,
                bio: result?.bio,
                phone: result?.phone
            }
        }
    });
}

export const updateUsername = async (req: Request & { userId?: string }, res: Response) => {
    const userId = req.userId!;
    const result = await userService.updateUsername(userId, req.body.username);
    res.json({
        status: 200,
        message: 'Username updated successfully',
    });
};

export const updateBio = async (req: Request & { userId?: string }, res: Response) => {
    const userId = req.userId!;
    const result = await userService.updateBio(userId, req.body.bio);
    res.json({
        status: 200,
        message: 'Bio updated successfully',
    });
};

export const updateEmail = async (req: Request & { userId?: string }, res: Response) => {
    const userId = req.userId!;
    const result = await userService.updateEmail(userId, req.body.email);
    res.json({
        status: 200,
        message: 'Email updated successfully',
    });
};

export const updatePhone = async (req: Request & { userId?: string }, res: Response) => {
    const userId = req.userId!;
    const result = await userService.updatePhone(userId, req.body.phone);
    res.json({
        status: 200,
        message: 'Phone number updated successfully',
    });
};

export const updatePassword = async (req: Request & { userId?: string }, res: Response) => {
    const userId = req.userId!;
    const result = await userService.updatePassword(
        userId,
        req.body.oldPassword,
        req.body.newPassword
    );

    res.json({ 
        status: 200,
        message: 'Password updated successfully'
    });
};

export const updateAvatar = async (req: Request & { userId?: string }, res: Response) => {
    const userId = req.userId!;
    const avatarUrl = req.file?.path || ''
    const result = await userService.updateAvatar(userId, avatarUrl);
    
    res.json({
        status: 200,
        message: 'Avatar updated successfully',
    });
};

export const deleteUser = async (req: Request & { userId?: string }, res: Response) => {
    const userId = req.userId!;
    const result = await userService.deleteUser(userId);
    res.json({
        status: 200,
        message: 'User deleted successfully',
    });
};
