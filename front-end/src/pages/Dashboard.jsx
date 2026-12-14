import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import Loader from "../components/common/Loader";
import WorkflowTable from "../components/workflow/WorkflowTable";

import {
  getWorkflows,
  deleteWorkflow,
} from "../api/workflowApi";

const Dashboard = () => {
  const navigate = useNavigate();

  const [workflows, setWorkflows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadWorkflows = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getWorkflows();

      const list = Array.isArray(data)
        ? data
        : data?.workflows || data?.data || [];

      setWorkflows(list);
    } catch (error) {
      console.error("Failed to load workflows:", error);

      setError(
        error.response?.data?.message ||
          error.message ||
          "Failed to load workflows."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadWorkflows();
  }, [loadWorkflows]);

  const handleDelete = async (workflowId) => {
    try {
      setError("");
      await deleteWorkflow(workflowId);

      setWorkflows((previous) =>
        previous.filter(
          (workflow) =>
            (workflow._id || workflow.id) !== workflowId
        )
      );
    } catch (error) {
      console.error("Delete failed:", error);

      setError(
        error.response?.data?.message ||
          error.message ||
          "Failed to delete workflow."
      );
    }
  };

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8 flex flex-wrap items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-gradient text-4xl font-extrabold tracking-tight">
            Dashboard
          </h1>

          <p className="mt-1 text-sm text-slate-400">
            Manage your workflows
            {!loading && (
              <span className="ml-2 rounded-full bg-white/10 px-2 py-0.5 text-xs text-slate-300">
                {workflows.length} total
              </span>
            )}
          </p>
        </div>

        <motion.button
          type="button"
          onClick={() => navigate("/workflows/create")}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          className="btn-glow rounded-xl px-6 py-3 text-sm font-semibold text-white"
        >
          + Create Workflow
        </motion.button>
      </motion.div>

      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-5 overflow-hidden rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-300"
          >
            {error}
          </motion.div>
        )}
      </AnimatePresence>

      {loading ? (
        <div className="flex justify-center py-20">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 0.9, ease: "linear" }}
            className="h-12 w-12 rounded-full border-4 border-white/10 border-t-fuchsia-500"
          />
        </div>
      ) : (
        <WorkflowTable
          workflows={workflows}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
};

export default Dashboard;