import express from "express";
import cors from "cors";
import multer from "multer";
import archiver from "archiver";

const app = express();
app.use(cors({ origin: "http://localhost:5173" }));

// Use memory storage to keep uploaded files in RAM
const upload = multer({ storage: multer.memoryStorage() });

app.post("/download-zip", upload.array("files"), async (req, res) => {
  const { zipName } = req.body;
  const zipFileName = (zipName || "archive") + ".zip";

  // Set headers for streaming download
  res.setHeader("Content-Disposition", `attachment; filename=${zipFileName}`);
  res.setHeader("Content-Type", "application/zip");

  const archive = archiver("zip", { zlib: { level: 9 } });
  archive.pipe(res);

  // Append each uploaded file to the zip
  req.files.forEach((file) => {
    archive.append(file.buffer, { name: file.originalname });
  });

  await archive.finalize();
});

app.listen(5000, () => console.log("Server running on port 5000"));
