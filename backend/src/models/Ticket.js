import mongoose from "mongoose";

const ticketSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Ticket title is required!"],
      trim: true,
      minlength: [3, "Ticket must contain at least 3 characters"],
      maxlength: [100, "Title cannot exceed more than 100 characters"],
    },
    description: {
      type: String,
      required: [true, "Ticket description is required!"],
      trim: true,
      minlength: [10, "Description must contain at least 10 characters"],
      maxlength: [2000, "Description cannot exceed 2000 characters"],
    },
    priority: {
      type: String,
      enum: ["Low", "Medium", "High"],
      required: [true, "Ticket Priority is required!"],
      default: "Medium",
    },
    status: {
      type: String,
      enum: ["Open", "In Progress", "Resolved"],
      default: "Open",
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Ticket creator is required!"],
    },
  },
  {
    timestamps: true,
  },
);

const Ticket = mongoose.model('Ticket', ticketSchema);

export default Ticket;