import { NoteModel } from './../../DB/model/note.model.js';

export const addNote = async (req) => {
    const { title, content } = req.body;
    const userId = req.userId;
    return await NoteModel.create({ title, content, userId });
};

export const updateNote = async (req) => {
    const { id } = req.params;      
    const { title, content } = req.body; 
    const userId = req.userId;      

    const updatedNote = await NoteModel.findOneAndUpdate(
        { _id: id, userId: userId },
        { title, content },          
        { new: true }                
    );

    return updatedNote;
};

export const replaceNote = async (req) => {
    const { noteId } = req.params;   
    const { title, content } = req.body; 
    const userId = req.userId;       

    const note = await NoteModel.findOneAndReplace(
        { _id: noteId, userId: userId }, 
        { title, content, userId },      
        { new: true }                  
    );

    return note;
};

export const updateAllNotesTitle = async (req) => {
    const { title } = req.body; 
    const userId = req.userId;  

    
    const result = await NoteModel.updateMany(
        { userId: userId },
        { title: title }   
    );

    return result;
};
export const deleteNote = async (req) => {
    const { noteId } = req.params;
    const userId = req.userId;     
    const note = await NoteModel.findOneAndDelete({ _id: noteId, userId: userId });
    
    return note;
};

export const getPaginatedNotes = async (req) => {
    let { page, limit } = req.query;
    page = parseInt(page) || 1;
    limit = parseInt(limit) || 3;
    const skip = (page - 1) * limit;

    const userId = req.userId;

    const notes = await NoteModel.find({ userId })
        .sort({ createdAt: -1 }) 
        .skip(skip)             
        .limit(limit);        

    return notes;
};
export const getNoteById = async (req) => {
    const { id } = req.params;
    const userId = req.userId; 

    const note = await NoteModel.findOne({ _id: id, userId: userId });
    
    return note;
};

export const getNoteByContent = async (req) => {
    const { content } = req.query; 
    const userId = req.userId;   

    
    const note = await NoteModel.findOne({ 
        content: content, 
        userId: userId 
    });
    
    return note;
};

export const deleteAllUserNotes = async (req) => {
    const userId = req.userId; 

    const result = await NoteModel.deleteMany({ userId: userId });
    
    return result;
};