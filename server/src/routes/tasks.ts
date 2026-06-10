import { Router } from "express";
import {
  getAllTasks,
  createTask,
  updateTask,
  toggleTask,
  deleteTask,
} from "../controllers/taskController";

const router = Router();

router.get("/", getAllTasks);
router.post("/", createTask);
router.put("/:id", updateTask);
router.patch("/:id/toggle", toggleTask);
router.delete("/:id", deleteTask);

export default router;
