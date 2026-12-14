import { useEffect, useState } from "react";
import {
  useNavigate,
  useParams,
} from "react-router-dom";

import Loader from "../components/common/Loader";
import WorkflowForm from "../components/workflow/WorkflowForm";

import {
  getWorkflowById,
  updateWorkflow,
} from "../api/workflowApi";

const EditorWorkflow = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [workflow, setWorkflow] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadWorkflow = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getWorkflowById(id);

        setWorkflow(data.workflow || data);
      } catch (error) {
        console.error(
          "Failed to load workflow:",
          error
        );

        setError(
          error.response?.data?.message ||
            "Failed to load workflow."
        );
      } finally {
        setLoading(false);
      }
    };

    loadWorkflow();
  }, [id]);

  const handleUpdate = async (workflowData) => {
    try {
      setSaving(true);
      setError("");

      await updateWorkflow(id, workflowData);

      navigate("/dashboard", { replace: true });
    } catch (error) {
      console.error(
        "Update workflow failed:",
        error
      );

      setError(
        error.response?.data?.message ||
          "Failed to update workflow."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <Loader size="large" />;
  }

  if (!workflow) {
    return (
      <div className="rounded-lg bg-red-100 p-4 text-red-700">
        Workflow not found.
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Edit Workflow
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Update your workflow details.
        </p>
      </div>

      {error && (
        <div className="mb-5 rounded-lg bg-red-100 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <WorkflowForm
        initialData={workflow}
        onSubmit={handleUpdate}
        loading={saving}
      />
    </div>
  );
};

export default EditorWorkflow;