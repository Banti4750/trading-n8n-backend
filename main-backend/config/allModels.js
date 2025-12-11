import mongoose, { Schema } from 'mongoose';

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
  {
    timestamps: true,
  }
);

const workflowSchema = new Schema({
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    nodes:[],
    edges:[],
    createdAt: {
        type: Date,
        default: Date.now
    }
})

const nodesSchema = new Schema({
    title: String,
    type: ["action", "trigger", ],
    description: String,
    credential:[]
})

const excutionsSchema = new Schema({
    workflowId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Workflow',
        required: true
    },
    status: {type: String, enum: ['pending', 'in-progress', 'completed', 'failed'], default: 'pending'},
    startedAt: {
        type: Date,
        default: Date.now
    },
    endedAt: Date,
})



export const Excutions = mongoose.model('Excutions', excutionsSchema);
export const Nodes = mongoose.model('Nodes', nodesSchema)
export const Workflow = mongoose.model('Workflow', workflowSchema);
export default mongoose.model('User', userSchema);
