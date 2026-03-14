import express from "express";
import {
  getAllLibrary,
  createLibrary,
  updateLibrary,
  deleteLibrary,
} from "../controllers/libraryController.js";

const router = express.Router();

router.get("/", getAllLibrary);
router.post("/", createLibrary);
router.put("/:id", updateLibrary);
router.delete("/:id", deleteLibrary);

export default router;