import { Router } from "express";
import { creatComment, updateComment, fetchComments, showComment, deleteComment } from "../controllers/CommentController.js";

const router = Router();

router.get("/", fetchComments);
router.get("/:id", showComment);

router.post("/", creatComment);

router.put("/:id", updateComment);

router.delete("/:id", deleteComment);

export default router;