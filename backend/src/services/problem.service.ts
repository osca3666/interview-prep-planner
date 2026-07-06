import { problemRepository } from "../repositories/problem.repository";

export const problemService = {
  listProblems() {
    return problemRepository.findAll();
  }
};
