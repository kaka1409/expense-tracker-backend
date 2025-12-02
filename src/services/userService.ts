import bcrypt from "bcrypt";
import User from "../models/User.model";

export const userService = {
    getUserInfo: async (userId: string) => {
        try {
            const user = await User.findById(userId)
            return user;
        } catch (error) {
            console.error(error);
        }
    },

    updateUsername: async (userId: string, username: string) => {
        return await User.findByIdAndUpdate(userId, { username }, { new: true });
    },

    updateBio: async (userId: string, bio: string) => {
        return await User.findByIdAndUpdate(userId, { bio }, { new: true });
    },

    updateEmail: async (userId: string, email: string) => {
        return await User.findByIdAndUpdate(userId, { email }, { new: true });
    },

    updatePhone: async (userId: string, phone: string) => {
        return await User.findByIdAndUpdate(userId, { phone }, { new: true });
    },

    updatePassword: async (
        userId: string,
        oldPassword: string,
        newPassword: string
    ) => {
        const user = await User.findById(userId);
        if (!user) throw new Error("User not found");

        const match = await bcrypt.compare(oldPassword, user.password);
        if (!match) throw new Error("Old password is incorrect");

        user.password = await bcrypt.hash(newPassword, 10);
        await user.save();

        return user;
    },

    updateAvatar: async (userId: string, avatarUrl: string) => {
        return await User.findByIdAndUpdate(userId, { avatarUrl }, { new: true });
    },

    deleteUser: async (userId: string) => {
        return await User.findByIdAndDelete(userId);
    },
};

 