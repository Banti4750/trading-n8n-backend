import mongoose, { Schema } from "mongoose";

/* =========================
   USER
========================= */

const userSchema = new Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

/* =========================
   NODE MASTER (ACTION/TRIGGER)
========================= */

const credentialFieldSchema = new Schema(
  {
    title: { type: String, required: true },
    type: { type: String, enum: ["string", "number"], required: true },
    required: { type: Boolean, default: false },
  },
  { _id: false }
);

const nodeSchema = new Schema(
  {
    title: { type: String, required: true },
    description: String,
    type: { type: String, enum: ["ACTION", "TRIGGER"], required: true },
    credentialsType: [credentialFieldSchema],
  },
  { timestamps: true }
);

/* =========================
   WORKFLOW (EMBEDDED NODES)
========================= */

const workflowNodeSchema = new Schema(
  {
    id: { type: String, required: true }, // react-flow node id
    type: { type: String, required: true },
    data: {
      kind: {
        type: String,
        enum: ["ACTION", "TRIGGER"],
        required: true,
      },
      metadata: Schema.Types.Mixed, // any
    },
    position: {
      x: { type: Number, required: true },
      y: { type: Number, required: true },
    },
    credentials: Schema.Types.Mixed, // any
  },
  { _id: false }
);

const workflowEdgeSchema = new Schema(
  {
    id: { type: String, required: true },
    source: { type: String, required: true },
    target: { type: String, required: true },
  },
  { _id: false }
);

const workflowSchema = new Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    nodes: [workflowNodeSchema],
    edges: [workflowEdgeSchema],
  },
  { timestamps: true }
);

/* =========================
   EXECUTIONS
========================= */

const executionSchema = new Schema(
  {
    workflowId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Workflow",
      required: true,
    },
    status: {
      type: String,
      enum: ["PENDING", "IN_PROGRESS", "COMPLETED", "FAILED"],
      default: "PENDING",
    },
    startTime: { type: Date, default: Date.now },
    endTime: Date,
  },
  { timestamps: true }
);

/* =========================
   MODELS EXPORT
========================= */

export const User = mongoose.model("User", userSchema);
export const Node = mongoose.model("Node", nodeSchema);
export const Workflow = mongoose.model("Workflow", workflowSchema);
export const Execution = mongoose.model("Execution", executionSchema);
