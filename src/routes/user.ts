import { Router } from "express";
import * as userController from "../controllers/userController";
// import { validate } from "../middlewares/validateMiddleware";
import { authMiddleware } from "../middlewares/authMiddleware";
// import {
//   updateUsernameSchema,
//   updateBioSchema,
//   updateEmailSchema,
//   updatePhoneSchema,
//   updatePasswordSchema,
// } from "../validations/user.validation";
import upload from "../utils/cloudinaryStorage";

const router = Router();

router.use(authMiddleware)

/**
 * @openapi
 * /api/v1/user/:
 *   get:
 *     summary: Get user info
 *     tags:
 *       - User
 *     requestBody:
 *       required: false
 *     responses:
 *       200:
 *         description: User info fetched successfully
 */
router.get("/", userController.getUserInfo);

router.put("/username",  userController.updateUsername);
router.put("/bio",  userController.updateBio);
router.put("/email",  userController.updateEmail);
router.put("/phone",  userController.updatePhone);
router.put("/password",  userController.updatePassword);
router.put("/avatar",  userController.updateAvatar);

router.delete("/delete", upload.single('avatar'), userController.deleteUser);
export default router;
