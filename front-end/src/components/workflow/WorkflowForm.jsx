import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import { WORKFLOW_PRIORITY } from "../../utils/constants";

const fieldBase =
  "w-full rounded-xl border px-4 py-3 text-sm outline-none transition";

const container = {
  hidden: { opacity: 0, y: 30, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut",
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};

const WorkflowForm = ({
  initialData = null,
  onSubmit,
  loading = false,
}) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: WORKFLOW_PRIORITY.MEDIUM,
    deadline: "",
  });

  const [errors, setErrors] = useState({});

  // Load existing workflow data when editing
  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || "",
        description: initialData.description || "",
        priority: initialData.priority || WORKFLOW_PRIORITY.MEDIUM,
        deadline: initialData.deadline
          ? initialData.deadline.substring(0, 10)
          : "",
      });
    }
  }, [initialData]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: "" }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = "Workflow title is required";
    } else if (formData.title.trim().length < 3) {
      newErrors.title = "Workflow title must be at least 3 characters";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Workflow description is required";
    }

    if (!formData.priority) {
      newErrors.priority = "Please select a priority";
    }

    if (!formData.deadline) {
      newErrors.deadline = "Deadline is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    onSubmit({
      title: formData.title.trim(),
      description: formData.description.trim(),
      priority: formData.priority,
      deadline: formData.deadline,
    });
  };

  const borderFor = (name) =>
    errors[name] ? "border-red-500/70" : "border-white/15";

  const ErrorText = ({ name }) =>
    errors[name] ? (
      <motion.p
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-1.5 text-xs text-rose-400"
      >
        {errors[name]}
      </motion.p>
    ) : null;

  return (
    <motion.form
      onSubmit={handleSubmit}
      variants={container}
      initial="hidden"
      animate="show"
      className="glass space-y-5 rounded-2xl p-6 md:p-8"
    >
      {/* Title */}
      <motion.div variants={item}>
        <label
          htmlFor="title"
          className="mb-2 block text-sm font-medium"
        >
          Workflow Title <span className="text-fuchsia-400">*</span>
        </label>
        <input
          id="title"
          name="title"
          type="text"
          placeholder="Enter workflow title"
          value={formData.title}
          onChange={handleChange}
          className={`${fieldBase} ${borderFor("title")}`}
        />
        <ErrorText name="title" />
      </motion.div>

      {/* Description */}
      <motion.div variants={item}>
        <label
          htmlFor="description"
          className="mb-2 block text-sm font-medium"
        >
          Description
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          placeholder="Enter workflow description"
          value={formData.description}
          onChange={handleChange}
          className={`${fieldBase} resize-none ${borderFor("description")}`}
        />
        <ErrorText name="description" />
      </motion.div>

      {/* Priority + Deadline side by side */}
      <div className="grid gap-5 md:grid-cols-2">
        <motion.div variants={item}>
          <label
            htmlFor="priority"
            className="mb-2 block text-sm font-medium"
          >
            Priority
          </label>
          <select
            id="priority"
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            className={`${fieldBase} ${borderFor("priority")}`}
          >
            <option value={WORKFLOW_PRIORITY.LOW}>Low</option>
            <option value={WORKFLOW_PRIORITY.MEDIUM}>Medium</option>
            <option value={WORKFLOW_PRIORITY.HIGH}>High</option>
          </select>
          <ErrorText name="priority" />
        </motion.div>

        <motion.div variants={item}>
          <label
            htmlFor="deadline"
            className="mb-2 block text-sm font-medium"
          >
            Deadline
          </label>
          <input
            id="deadline"
            name="deadline"
            type="date"
            value={formData.deadline}
            onChange={handleChange}
            className={`${fieldBase} ${borderFor("deadline")}`}
          />
          <ErrorText name="deadline" />
        </motion.div>
      </div>

      {/* Submit */}
      <motion.div variants={item}>
        <motion.button
          type="submit"
          disabled={loading}
          whileHover={{ scale: loading ? 1 : 1.02 }}
          whileTap={{ scale: loading ? 1 : 0.97 }}
          className="btn-glow w-full rounded-xl px-6 py-3.5 text-base font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading
            ? "Please wait..."
            : initialData
            ? "Update Workflow"
            : "Create Workflow"}
        </motion.button>
      </motion.div>
    </motion.form>
  );
};

export default WorkflowForm;