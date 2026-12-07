import Ticket from "../models/Ticket.js";
import mongoose from "mongoose";

export const createTicket = async (req, res) => {
  try {
    const { title, description, priority } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    if (
      typeof title !== "string" ||
      title.trim().length < 3 ||
      title.trim().length > 100
    ) {
      return res.status(400).json({
        success: false,
        message: "Title must be between 3 and 100 characters",
      });
    }

    if (
      typeof description !== "string" ||
      description.trim().length < 10 ||
      description.trim().length > 2000
    ) {
      return res.status(400).json({
        success: false,
        message: "Description must be between 10 and 2000 characters",
      });
    }

    const allowedPriorities = ["Low", "Medium", "High"];

    if (priority !== undefined && !allowedPriorities.includes(priority)) {
      return res.status(400).json({
        success: false,
        message: "Priority must be Low, Medium or High",
      });
    }

    const ticket = await Ticket.create({
      title: title.trim(),
      description: description.trim(),
      priority: priority || "Medium",
      // We are taking the user's ID from the verified JWT, not from the Postman request body.
      // This prevents someone from creating a ticket on behalf of another user by changing the userId
      userId: req.user.userId,
    });

    return res.status(201).json({
      success: true,
      message: "Ticket created successfully",
      ticket,
    });
  } catch (error) {
    console.error("Ticket creation error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Server error occured while creating ticket",
    });
  }
};

export const getMyTickets = async (req, res) => {
  try {
    const tickets = await Ticket.find({
      // Only tickets belonging to the user themselves and by last created as firs.
      userId: req.user.userId,
    }).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      count: tickets.length,
      tickets,
    });
  } catch (error) {
    console.error("Fetch tickets error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching tickets",
    });
  }
};

export const getTicketById = async (req, res) => {
  try {
    const { id } = req.params;
    // validate mongodb id
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid ticket id",
      });
    }

    // find ticket with the help of ticket id and corresponding user
    const ticket = await Ticket.findOne({
      _id: id,
      userId: req.user.userId,
    });
    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found",
      });
    }

    return res.status(200).json({
      success: true,
      ticket,
    });
  } catch (error) {
    console.error("Fetch ticket eror", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error while fetching the ticket",
    });
  }
};

export const updateTicket = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, priority } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid ticket id",
      });
    }

    const ticket = await Ticket.findOne({
      _id: id,
      userId: req.user.userId,
    });

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found!",
      });
    }

    if (ticket.status !== "Open") {
      return res.status(400).json({
        success: false,
        message: "Only open tickets can be updated!",
      });
    }

    if (title !== undefined) {
      if (
        typeof title !== "string" ||
        title.trim().length < 3 ||
        title.trim().length > 100
      ) {
        return res.status(400).json({
          success: false,
          message: "Title must be between 3 and 100 characters",
        });
      }
      ticket.title = title;
    }

    if (description !== undefined) {
      if (
        typeof description !== "string" ||
        description.trim().length < 10 ||
        description.trim().length > 2000
      ) {
        return res.status(400).json({
          success: false,
          message: "Description must be between 10 and 2000 characters",
        });
      }

      ticket.description = description.trim();
    }

    if (priority !== undefined) {
      const allowedPriorities = ["Low", "Medium", "High"];

      if (!allowedPriorities.includes(priority)) {
        return res.status(400).json({
          success: false,
          message: "Priority must be Low, Medium or High",
        });
      }

      ticket.priority = priority;
    }

    // save updates ticket
    await ticket.save();

    return res.status(200).json({
      success: true,
      message: "Ticket updated successfully",
      ticket,
    });
  } catch (error) {
    console.error("Update ticket error", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error while updating ticket",
    });
  }
};


export const deleteTicket = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid ticket ID",
      });
    }

    const ticket = await Ticket.findOne({
      _id: id,
      userId: req.user.userId,
    });

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found",
      });
    }

    if (!["Open", "Resolved"].includes(ticket.status)) {
      return res.status(400).json({
        success: false,
        message: "Only open or resolved tickets can be deleted",
      });
    }

    await ticket.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Ticket deleted successfully!",
    });
  } catch (error) {
    console.error("Ticket deletion error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Server error while deleting ticket",
    });
  }
};


export const getAllTickets = async (req, res) => {
  try {
    // Our Ticket model stores the creator's MongoDB user ID in userId.
    // .populate('userId', 'fullName email') replaces that ID with the creator's name and email. We don't expose their password.

    const { status, priority, search } = req.query;
    const filter = {};

    if (search) {
      filter.title = {
        $regex: search,
        // Here, i makes the search case-insensitive.
        $options: "i",
      };
    }
    if (status) {
      const allowedStatuses = ["Open", "In Progress", "Resolved"];
      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
          status: false,
          message: "Invalid Status value",
        });
      }
      filter.status = status;
    }

    if (priority) {
      const allowedPriorities = ["Low", "Medium", "High"];
      if (!allowedPriorities.includes(priority)) {
        return res.status(400).json({
          status: false,
          message: "Invalid Priority Value",
        });
      }
      filter.priority = priority;
    }

    const tickets = await Ticket.find(filter)
      .populate("userId", "fullName email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: tickets.length,
      tickets,
    });
  } catch (error) {
    console.error("Admin ticket fetch error", error.message);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch tickets",
      error: error.message,
    });
  }
};

export const updateTicketStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid ticket id",
      });
    }
    const allowedStatuses = ["Open", "In Progress", "Resolved"];

    if (!allowedStatuses.includes(status) || !status) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid ticket status",
      });
    }
    const ticket = await Ticket.findById(id);

    if (!ticket) {
      return res.status(400).json({
        status: false,
        message: "Ticket not found",
      });
    }

    ticket.status = status;
    await ticket.save();

    return res.status(200).json({
      success: true,
      message: "Ticket status updated successfully",
      ticket,
    });
    
  } catch (error) {
    console.error("Ticket Status update error:", error.message);
    return res.status(500).json({
      status: false,
      message: "Server error while updating the ticket status",
    });
  }
};
