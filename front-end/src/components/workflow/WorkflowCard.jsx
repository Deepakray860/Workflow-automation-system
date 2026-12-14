import { useNavigate } from "react-router-dom";
import Button from "../common/Button";

const WorkflowCard = ({ workflow, onDelete }) => {
  const navigate = useNavigate();

  const {
    _id,
    id,
    name,
    description,
    status,
    createdAt,
  } = workflow;

  const workflowId = _id || id;

  const handleEdit = () => {
    navigate(`/workflows/${workflowId}/edit`);
  };

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this workflow?")) {
      onDelete(workflowId);
    }
  };

  return (
    <div className="rounded-xl border bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="mb-3 flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-800">
            {name}
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            {description || "No description available"}
          </p>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            status === "active"
              ? "bg-green-100 text-green-700"
              : "bg-gray-100 text-gray-600"
          }`}
        >
          {status || "inactive"}
        </span>
      </div>

      {createdAt && (
        <p className="mb-4 text-xs text-gray-400">
          Created:{" "}
          {new Date(createdAt).toLocaleDateString()}
        </p>
      )}

      <div className="flex gap-2">
        <Button
          variant="outline"
          onClick={handleEdit}
        >
          Edit
        </Button>

        <Button
          variant="danger"
          onClick={handleDelete}
        >
          Delete
        </Button>
      </div>
    </div>
  );
};

export default WorkflowCard;