import type { Request, Response } from "express";
import { reviewService } from "../services/review.service";

export const getReviews = (_req: Request, res: Response) => {
  res.json(reviewService.listReviews());
};
