const mongoose = require("mongoose");
const Election = require("../models/Election");
const Candidate = require("../models/Candidate");
const Vote = require("../models/Vote");

const createElection = async (req, res) => {
  try {
    const { title, description, startDate, endDate, candidates } = req.body;

    if (!title || !startDate || !endDate || !Array.isArray(candidates) || candidates.length < 2) {
      return res.status(400).json({
        message: "title, startDate, endDate, and at least 2 candidates are required",
      });
    }

    const parsedStartDate = new Date(startDate);
    const parsedEndDate = new Date(endDate);

    if (Number.isNaN(parsedStartDate.getTime()) || Number.isNaN(parsedEndDate.getTime())) {
      return res.status(400).json({ message: "Invalid startDate or endDate" });
    }

    if (parsedStartDate >= parsedEndDate) {
      return res.status(400).json({ message: "startDate must be before endDate" });
    }

    const hasInvalidCandidate = candidates.some(
      (candidate) => !candidate || typeof candidate.name !== "string" || !candidate.name.trim()
    );
    if (hasInvalidCandidate) {
      return res.status(400).json({ message: "Each candidate must have a valid name" });
    }

    const election = await Election.create({
      title,
      description,
      startDate: parsedStartDate,
      endDate: parsedEndDate,
      createdBy: req.user.userId,
    });

    const candidateDocs = candidates.map((candidate) => ({
      name: candidate.name,
      party: candidate.party || "",
      election: election._id,
    }));

    const createdCandidates = await Candidate.insertMany(candidateDocs);

    return res.status(201).json({
      message: "Election created successfully",
      election,
      candidates: createdCandidates,
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

const listElections = async (req, res) => {
  try {
    const elections = await Election.find().sort({ createdAt: -1 }).lean();

    const electionsWithCandidates = await Promise.all(
      elections.map(async (election) => {
        const candidates = await Candidate.find({ election: election._id }).lean();
        return {
          ...election,
          candidates,
        };
      })
    );

    return res.status(200).json({ elections: electionsWithCandidates });
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getElectionById = async (req, res) => {
  try {
    const election = await Election.findById(req.params.id).lean();
    if (!election) {
      return res.status(404).json({ message: "Election not found" });
    }

    const candidates = await Candidate.find({ election: election._id }).lean();

    return res.status(200).json({
      election: {
        ...election,
        candidates,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getMyVoteStatus = async (req, res) => {
  try {
    const electionId = req.params.id;
    const election = await Election.findById(electionId).lean();

    if (!election) {
      return res.status(404).json({ message: "Election not found" });
    }

    const existingVote = await Vote.findOne({
      election: electionId,
      voter: req.user.userId,
    }).lean();

    return res.status(200).json({
      hasVoted: Boolean(existingVote),
      message: existingVote ? "You have already voted" : "You have not voted yet",
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

const castVote = async (req, res) => {
  try {
    const { candidateId } = req.body;
    const electionId = req.params.id;

    if (!candidateId) {
      return res.status(400).json({ message: "candidateId is required" });
    }

    const election = await Election.findById(electionId);
    if (!election) {
      return res.status(404).json({ message: "Election not found" });
    }

    const now = new Date();
    if (now < election.startDate || now > election.endDate) {
      return res.status(400).json({ message: "Election is not active" });
    }

    const candidate = await Candidate.findOne({ _id: candidateId, election: electionId });
    if (!candidate) {
      return res.status(400).json({ message: "Candidate does not belong to this election" });
    }

    const existingVote = await Vote.findOne({
      election: electionId,
      voter: req.user.userId,
    });

    if (existingVote) {
      return res.status(409).json({ message: "You have already voted in this election" });
    }

    await Vote.create({
      election: electionId,
      candidate: candidateId,
      voter: req.user.userId,
    });

    return res.status(201).json({ message: "Vote cast successfully" });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "You have already voted in this election" });
    }
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getElectionResults = async (req, res) => {
  try {
    const electionId = req.params.id;
    const election = await Election.findById(electionId).lean();

    if (!election) {
      return res.status(404).json({ message: "Election not found" });
    }

    const candidates = await Candidate.find({ election: electionId }).lean();
    const voteCounts = await Vote.aggregate([
      { $match: { election: new mongoose.Types.ObjectId(electionId) } },
      { $group: { _id: "$candidate", votes: { $sum: 1 } } },
    ]);

    const voteCountMap = voteCounts.reduce((acc, item) => {
      acc[item._id.toString()] = item.votes;
      return acc;
    }, {});

    const results = candidates.map((candidate) => ({
      candidateId: candidate._id,
      name: candidate.name,
      party: candidate.party,
      votes: voteCountMap[candidate._id.toString()] || 0,
    }));

    return res.status(200).json({
      election: {
        _id: election._id,
        title: election.title,
        startDate: election.startDate,
        endDate: election.endDate,
      },
      results,
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = {
  createElection,
  listElections,
  getElectionById,
  getMyVoteStatus,
  castVote,
  getElectionResults,
};
