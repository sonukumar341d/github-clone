const express = require("express");
const issueController = require("../controllers/issueController");

const issueRouter = express.Router();

issueRouter.get("/issues", issueController.getAllIssues);
issueRouter.post("/issues", issueController.createIssue);
issueRouter.get("/issues/:id", issueController.getIssueById);
issueRouter.put("/issues/:id", issueController.updateIssueById);
issueRouter.delete("/issues/:id", issueController.deleteIssueById);

module.exports = issueRouter;
