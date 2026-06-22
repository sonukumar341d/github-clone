const express = require("express");
const repoController = require("../controllers/repoController");

const repoRouter = express.Router();

repoRouter.get("/repositories", repoController.getAllRepositories);
repoRouter.post("/repositories", repoController.createRepository);
repoRouter.get("/repositories/:id", repoController.fetchRepositoryById);
repoRouter.put("/repositories/:id", repoController.updateRepositoryById);
repoRouter.delete("/repositories/:id", repoController.deleteRepositoryById);
repoRouter.get(
  "/user/:userId/repositories",
  repoController.fetchRepositoriesForCurrentUser,
);
repoRouter.patch(
  "/repositories/:id/toggle",
  repoController.toggleVisibilityById,
);

module.exports = repoRouter;
