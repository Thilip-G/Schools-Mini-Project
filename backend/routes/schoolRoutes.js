import express from "express";
import { addSchool, getSchools } from "../controllers/schoolController.js";
import { upload } from "../middleware/upload.js";

const router = express.Router();

router.post("/", upload.single("image"), addSchool);
router.get("/", getSchools);

export default router;
