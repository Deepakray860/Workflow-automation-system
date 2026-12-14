import apiClient from "./axios";

export const getWorkflows = async () => {
  return apiClient.get("/workflows");
};

export const getWorkflowById = async (id) => {
  return apiClient.get(`/workflows/${id}`);
};

export const createWorkflow = async (workflowData) => {
  return apiClient.post("/workflows", workflowData);
};

export const updateWorkflow = async (id, workflowData) => {
  return apiClient.put(`/workflows/${id}`, workflowData);
};

export const deleteWorkflow = async (id) => {
  return apiClient.delete(`/workflows/${id}`);
};