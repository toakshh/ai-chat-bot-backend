import mongoose from "mongoose";


const messageSchema = new mongoose.Schema({
    role: {
        type: String,
        required: true,
        enum: ["user", "assistant", "system", "function","developer"]   
    },
    content: {
        type: String,
        required: true
    },
    timestamp: {
        type: Date,
        default: Date.now
    }
})

const ChatSchema = new mongoose.Schema({
    chatId: {
        type: String,
        required: true
    },
    messages: [messageSchema],
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    product: {
        type: String,
        required: true
    }

}, {
    timestamps: true
});


export const Chat = mongoose.model("Chat", ChatSchema)