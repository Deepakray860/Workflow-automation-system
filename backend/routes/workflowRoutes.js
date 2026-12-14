const express = require("express");
const router = express.Router();

const {
  createWorkflow,
  getWorkflows,
  getWorkflowById,
  updateWorkflow,
  deleteWorkflow,
} = require("../controllers/workflowController");

const authMiddleware = require("../middleware/authMiddleware");

// ==============================
// Workflow Routes
// ==============================

// Create Workflow
router.post("/", authMiddleware, createWorkflow);

// Get All Workflows
router.get("/", authMiddleware, getWorkflows);

// Get Single Workflow
router.get("/:id", authMiddleware, getWorkflowById);

// Update Workflow
router.put("/:id", authMiddleware, updateWorkflow);

// Delete Workflow
router.delete("/:id", authMiddleware, deleteWorkflow);

module.exports = router;