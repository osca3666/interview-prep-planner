import { reviewRepository } from "../repositories/review.repository";

export const reviewService = {
  listReviews() {
    return reviewRepository.findAll();
  }
};
