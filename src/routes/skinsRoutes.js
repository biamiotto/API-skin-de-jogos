import express from "express";
import { createSkin, deleteSkin, getAllSkins, getSkinById, updateSkin } from "../controllers/skinsController.js";

const router = express.Router();

router.get("/", getAllSkins);
router.get("/:id", getSkinById);
router.post("/", createSkin);
router.delete("/:id", deleteSkin);
router.put("/:id", updateSkin);

export default router;