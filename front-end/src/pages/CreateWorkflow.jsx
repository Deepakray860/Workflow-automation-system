import { useState } from "react";
import { useNavigate } from "react-router-dom";

import WorkflowForm from "../components/workflow/WorkflowForm";
import { createWorkflow } from "../api/workflowApi";

const CreateWorkflow = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCreate = async (workflowData) => {
    try {
      setLoading(true);
      setError("");

      await createWorkflow(workflowData);

      navigate("/dashboard", { replace: true });
    } catch (error) {
      console.error("Create workflow failed:", error);

      setError(
        error.response?.data?.message ||
          "Failed to create workflow."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6">
        <h1 className="text-gradient text-3xl font-extrabold">
          Create Workflow
        </h1>

        <p className="mt-1 text-sm text-slate-400">
          Create a new automation workflow.
        </p>
      </div>

      {error && (
        <div className="mb-5 rounded-lg bg-red-100 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <WorkflowForm
        onSubmit={handleCreate}
        loading={loading}
      />
    </div>
  );
};

export default CreateWorkflow;