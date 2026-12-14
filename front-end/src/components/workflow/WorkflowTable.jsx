import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const priorityStyle = {
  low: "bg-emerald-500/15 text-emerald-300 ring-emerald-400/40 shadow-emerald-500/30",
  medium:
    "bg-amber-500/15 text-amber-300 ring-amber-400/40 shadow-amber-500/30",
  high: "bg-rose-500/15 text-rose-300 ring-rose-400/40 shadow-rose-500/30",
};

const WorkflowTable = ({ workflows = [], onDelete }) => {
  const navigate = useNavigate();

  if (workflows.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass rounded-2xl p-14 text-center"
      >
        <div className="animate-float text-6xl">🚀</div>
        <h3 className="mt-4 text-xl font-bold text-white">
          No workflows yet
        </h3>
        <p className="mt-1 text-sm text-slate-400">
          Create your first workflow to get started.
        </p>
        <motion.button
          type="button"
          onClick={() => navigate("/workflows/create")}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          className="btn-glow mt-6 rounded-xl px-6 py-3 text-sm font-semibold text-white"
        >
          + Create Workflow
        </motion.button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass overflow-x-auto rounded-2xl"
    >
      <table className="min-w-full text-left text-sm">
        <thead>
          <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-slate-400">
            <th className="px-5 py-4">Title</th>
            <th className="px-5 py-4">Description</th>
            <th className="px-5 py-4">Priority</th>
            <th className="px-5 py-4">Deadline</th>
            <th className="px-5 py-4 text-right">Actions</th>
          </tr>
        </thead>

        <tbody>
          <AnimatePresence>
            {workflows.map((w, index) => {
              const id = w._id || w.id;
              const priority = String(w.priority || "").toLowerCase();

              return (
                <motion.tr
                  key={id}
                  layout
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 60, transition: { duration: 0.25 } }}
                  transition={{ delay: index * 0.06, duration: 0.4 }}
                  whileHover={{
                    backgroundColor: "rgba(168, 85, 247, 0.08)",
                    scale: 1.005,
                  }}
                  className="border-b border-white/5 last:border-0"
                >
                  <td className="px-5 py-4 font-semibold text-white">
                    {w.title}
                  </td>

                  <td className="max-w-xs truncate px-5 py-4 text-slate-400">
                    {w.description}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold shadow-md ring-1 ${
                        priorityStyle[priority] ||
                        "bg-slate-500/15 text-slate-300 ring-slate-400/40"
                      }`}
                    >
                      {w.priority}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-slate-300">
                    {w.deadline
                      ? new Date(w.deadline).toLocaleDateString()
                      : "-"}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-right">
                    <motion.button
                      type="button"
                      onClick={() => navigate(`/workflows/${id}/edit`)}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.92 }}
                      className="mr-2 rounded-lg bg-indigo-500/15 px-3 py-1.5 text-xs font-semibold text-indigo-300 ring-1 ring-indigo-400/30 transition hover:bg-indigo-500/30"
                    >
                      ✏️ Edit
                    </motion.button>

                    <motion.button
                      type="button"
                      onClick={() => onDelete(id)}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.92 }}
                      className="rounded-lg bg-rose-500/15 px-3 py-1.5 text-xs font-semibold text-rose-300 ring-1 ring-rose-400/30 transition hover:bg-rose-500/30"
                    >
                      🗑️ Delete
                    </motion.button>
                  </td>
                </motion.tr>
              );
            })}
          </AnimatePresence>
        </tbody>
      </table>
    </motion.div>
  );
};

export default WorkflowTable;