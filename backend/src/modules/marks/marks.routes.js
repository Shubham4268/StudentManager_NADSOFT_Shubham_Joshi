import { Router } from "express";
import { addMarks, updateMarks, deleteMarks } from "./marks.controller.js";

const router = Router();

router.post("/", addMarks);
router.put("/:id", updateMarks);
router.delete("/:id", deleteMarks);

export default router;