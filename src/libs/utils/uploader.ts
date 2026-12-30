import fs from "fs";
import path from "path";
import multer from "multer";
import { v4 } from "uuid";

/** Multer Image Uploader */
function getTargetImageStorage(address: any) {
  const target = `./uploads/${address}`;
  // Folder bo'lmasa multer xato beradi — oldindan yaratib qo'yamiz
  fs.mkdirSync(target, { recursive: true });

  return multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, target);
    },
    filename: function (req, file, cb) {
      const extension = path.parse(file.originalname).ext;
      const random_name = v4() + extension;
      cb(null, random_name);
    },
  });
}

const makeUploader = (address: string) => {
  const storage = getTargetImageStorage(address);
  return multer({ storage: storage });
};

export default makeUploader;
