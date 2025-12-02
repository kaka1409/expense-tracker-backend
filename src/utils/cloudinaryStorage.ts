import { CloudinaryStorage } from "multer-storage-cloudinary";
import multer from "multer";
import { cloudinary } from "../config/cloudinary";

const storage = new CloudinaryStorage({
  cloudinary,
  params: (req, file) => ({
    folder: "uploads/invoices",
    allowed_formats: ["jpg", "jpeg", "png", "webp"],
    public_id: file.originalname,
  }),
});

const upload = multer({ storage });

export default upload;
