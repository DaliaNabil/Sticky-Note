import { Schema, model, Types } from "mongoose";

const noteSchema = new Schema({
   title: { 
    type: String, 
    required: [true, "Title is required"],
    validate: {
        validator: function(v) {
            return v !== v.toUpperCase(); 
        },
        message: "Title cannot be entirely uppercase (e.g., 'FIRST NOTE'). Please use mixed case."
    }
},
    content: { type: String, required: true },
    userId: { type: Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

export const NoteModel = model("Note", noteSchema);