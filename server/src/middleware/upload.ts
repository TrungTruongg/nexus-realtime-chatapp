import multer from "multer";
import cloudinary from "../config/cloudinary";

const allowedMimeTypes = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
]);

const storage = {
  _handleFile(_req: any, file: any, callback: any) {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "shopee_uploads",
        resource_type: "image",
        allowed_formats: ["jpg", "jpeg", "png", "webp"],
      },
      (error, result) => {
        if (error) {
          callback(error);
          return;
        }

        callback(null, {
          path: result?.secure_url,
          filename: result?.public_id,
          size: result?.bytes,
        });
      },
    );

    file.stream.pipe(uploadStream);
  },
  _removeFile(_req: any, file: any, callback: any) {
    if (!file.filename) {
      callback(null);
      return;
    }

    cloudinary.uploader.destroy(file.filename).finally(() => callback(null));
  },
};

const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
  fileFilter: (_req: any, file: any, callback: any) => {
    if (!allowedMimeTypes.has(file.mimetype)) {
      callback(new Error("Only jpg, jpeg, png, and webp files are allowed"));
      return;
    }

    callback(null, true);
  },
});

export default upload;
