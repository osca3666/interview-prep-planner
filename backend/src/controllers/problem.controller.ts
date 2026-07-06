import type { Request, Response } from "express";
import { problemService } from "../services/problem.service";

export const getProblems = (_req: Request, res: Response) => {
  res.json(problemService.listProblems());
};
