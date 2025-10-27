import mongoose from "mongoose";


const DocumentSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    },
    vectorId: {
        type: String,
        required: true
    },
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true
    }
},
{
    timestamps: true
})

export const Document = mongoose.model("Document", DocumentSchema)