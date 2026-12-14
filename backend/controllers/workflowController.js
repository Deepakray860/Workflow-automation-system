const Workflow = require("../models/Workflow");

// @desc    Create Workflow
// @route   POST /api/workflows
// @access  Private
const createWorkflow = async (req, res) => {
  try {
    const {
      title,
      description,
      assignedUsers,
      priority,
      deadline,
      status,
    } = req.body;

    // Validation
    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: "Title and description are required",
      });
    }

    const workflow = await Workflow.create({
      title,
      description,
      assignedUsers: assignedUsers || [],
      priority: priority || "Medium",
      deadline,
      status: status || "Pending",
      createdBy: req.user.id,
    });

    const populatedWorkflow = await Workflow.findById(workflow._id)
      .populate("createdBy", "name email")
      .populate("assignedUsers", "name email");

    res.status(201).json({
      success: true,
      message: "Workflow created successfully",
      data: populatedWorkflow,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get All Workflows
// @route   GET /api/workflows
// @access  Private
const getWorkflows = async (req, res) => {
  try {
    const {
      status,
      priority,
      search,
      page = 1,
      limit = 10,
    } = req.query;

    const query = {};

    // Filters
    if (status) query.status = status;
    if (priority) query.priority = priority;

    // Search
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    const workflows = await Workflow.find(query)
      .populate("createdBy", "name email")
      .populate("assignedUsers", "name email")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Workflow.countDocuments(query);

    res.status(200).json({
      success: true,
      total,
      currentPage: Number(page),
      totalPages: Math.ceil(total / limit),
      data: workflows,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get Single Workflow
// @route   GET /api/workflows/:id
// @access  Private
const getWorkflowById = async (req, res) => {
  try {
    const workflow = await Workflow.findById(req.params.id)
      .populate("createdBy", "name email")
      .populate("assignedUsers", "name email");

    if (!workflow) {
      return res.status(404).json({
        success: false,
        message: "Workflow not found",
      });
    }

    res.status(200).json({
      success: true,
      data: workflow,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update Workflow
// @route   PUT /api/workflows/:id
// @access  Private
const updateWorkflow = async (req, res) => {
  try {
    const workflow = await Workflow.findById(req.params.id);

    if (!workflow) {
      return res.status(404).json({
        success: false,
        message: "Workflow not found",
      });
    }

    // Optional: Only creator can update
    if (workflow.createdBy.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to update this workflow",
      });
    }

    const updatedWorkflow = await Workflow.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    )
      .populate("createdBy", "name email")
      .populate("assignedUsers", "name email");

    res.status(200).json({
      success: true,
      message: "Workflow updated successfully",
      data: updatedWorkflow,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Delete Workflow
// @route   DELETE /api/workflows/:id
// @access  Private
const deleteWorkflow = async (req, res) => {
  try {
    const workflow = await Workflow.findById(req.params.id);

    if (!workflow) {
      return res.status(404).json({
        success: false,
        message: "Workflow not found",
      });
    }

    // Optional: Only creator can delete
    if (workflow.createdBy.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to delete this workflow",
      });
    }

    await workflow.deleteOne();

    res.status(200).json({
      success: true,
      message: "Workflow deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createWorkflow,
  getWorkflows,
  getWorkflowById,
  updateWorkflow,
  deleteWorkflow,
};