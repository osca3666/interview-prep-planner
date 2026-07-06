import { Router } from "express";
import { getProblems } from "../controllers/problem.controller";

const router = Router();

router.get("/", getProblems);

export default router;
