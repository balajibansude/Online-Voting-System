import axiosClient from "./axiosClient";

export const electionService = {
  async listElections() {
    const { data } = await axiosClient.get("/elections");
    return data;
  },

  async getElection(electionId) {
    const { data } = await axiosClient.get(`/elections/${electionId}`);
    return data;
  },

  async createElection(payload) {
    const { data } = await axiosClient.post("/elections", payload);
    return data;
  },

  async castVote(electionId, candidateId) {
    const { data } = await axiosClient.post(`/elections/${electionId}/vote`, { candidateId });
    return data;
  },

  async getMyVoteStatus(electionId) {
    const { data } = await axiosClient.get(`/elections/${electionId}/my-vote`);
    return data;
  },

  async getResults(electionId) {
    const { data } = await axiosClient.get(`/elections/${electionId}/results`);
    return data;
  },
};
