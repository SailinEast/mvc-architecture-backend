import express from "express";
import {createProfile, deleteProfile, getAll, getProfile, updateProfile} from "../controllers/profileController.js";
import {validate} from "../middleware/validateProfile.js";

const router = express.Router()

router.get("/", getAll);

router.get("/:id", getProfile);

router.post("/", validate, createProfile);

router.put("/:id", validate, updateProfile);

router.delete("/:id", deleteProfile);

export default router;