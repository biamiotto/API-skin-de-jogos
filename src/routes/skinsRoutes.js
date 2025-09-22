import express from "express";
import { createSkin, getAllSkins, getSkinById } from "../controllers/skinsController.js";

const router = express.Router();

router.get("/", getAllSkins);
router.get("/:id", getSkinById);
router.post("/", createSkin);

export default router;