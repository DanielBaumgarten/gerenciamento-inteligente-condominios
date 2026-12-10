import multer from "multer";

const storage = multer.memoryStorage();

export const upload = multer({
  storage,

  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 2,
  },

  fileFilter: (req, file, callback) => {
    const tiposPermitidos = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!tiposPermitidos.includes(file.mimetype)) {
      callback(new Error("Formato inválido. Envie JPG, PNG ou WEBP."));
      return;
    }

    callback(null, true);
  },
});