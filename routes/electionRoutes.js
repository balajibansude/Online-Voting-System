const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const {
  createElection,
  listElections,
  getElectionById,
  getMyVoteStatus,
  castVote,
  getElectionResults,
} = require("../controllers/electionController");

const router = express.Router();

router.get("/", listElections);
router.get("/:id", getElectionById);
router.get("/:id/results", getElectionResults);
router.get("/:id/my-vote", authMiddleware, getMyVoteStatus);
router.post("/", authMiddleware, createElection);
router.post("/:id/vote", authMiddleware, castVote);

module.exports = router;
