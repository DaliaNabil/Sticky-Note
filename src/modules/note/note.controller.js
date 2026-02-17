import { Router } from 'express';
import * as noteService from './note.service.js';
import { auth } from '../../middleware/auth.middleware.js'; 
import { successResponse } from '../../common/utils/response/success.response.js';

const router = Router();

// (POST)
router.post("/", auth, async (req, res, next) => {
    try {
        const note = await noteService.addNote(req);
        return successResponse({ res, status: 201, data: { note } });
    } catch (error) {
        next(error);
    }
});

// (GET)
router.get("/", async (req, res, next) => {
    try {
        const notes = await noteService.allNotes();
        return successResponse({ res, data: { notes } });
    } catch (error) {
        next(error);
    }
});


router.patch("/:id", auth, async (req, res, next) => {
    try {
        const note = await noteService.updateNote(req);

        
        if (!note) {
            return res.status(404).json({ 
                message: "Note not found or you're not the owner!" 
            });
        }

        return res.status(200).json({ 
            message: "Note updated successfully ✅", 
            note 
        });
    } catch (error) {
        next(error);
    }
});


//  Replace the entire note 
router.put("/replace/:noteId", auth, async (req, res, next) => {
    try {
        const note = await noteService.replaceNote(req);

        if (!note) {
            return res.status(404).json({ 
                message: "Note not found or you are not authorized to replace it" 
            });
        }

        return res.status(200).json({ 
            message: "Note replaced successfully ✅", 
            note 
        });
    } catch (error) {
        next(error);
    }
});

//  Update all notes 
router.patch("/all/titles", auth, async (req, res, next) => {
    try {
        const result = await noteService.updateAllNotesTitle(req);

        if (result.matchedCount === 0) {
            return res.status(404).json({ message: "No notes found for this user" });
        }

        return res.status(200).json({ 
            message: "All notes titles updated successfully ✅", 
            info: result 
        });
    } catch (error) {
        next(error);
    }
});

//  Delete a  Note 
router.delete("/:noteId", auth, async (req, res, next) => {
    try {
        const note = await noteService.deleteNote(req);

        if (!note) {
            return res.status(404).json({ 
                message: "Note not found or you are not authorized to delete it" 
            });
        }

     
        return res.status(200).json({ 
            message: "Note deleted successfully 🗑️", 
            deletedNote: note 
        });
    } catch (error) {
        next(error);
    }
});

// Paginated list of notes sorted by createdAt
router.get("/paginate-sort", auth, async (req, res, next) => {
    try {
        const notes = await noteService.getPaginatedNotes(req);

        return res.status(200).json({ 
            message: "Success", 
            results: notes.length,
            notes 
        });
    } catch (error) {
        next(error);
    }
});

// 8. Get a note  by  content
router.get("/note-by-content", auth, async (req, res, next) => {
    try {
        const note = await noteService.getNoteByContent(req);

        if (!note) {
            return res.status(404).json({ 
                message: "No note found with this content for your account" 
            });
        }

        return res.status(200).json({ 
            message: "Success", 
            note 
        });
    } catch (error) {
        next(error);
    }
});




router.get("/:id", auth, async (req, res, next) => {
    try {
        const note = await noteService.getNoteById(req);

       
        if (!note) {
            return res.status(404).json({ 
                message: "Note not found or you are not authorized to view it" 
            });
        }

        return res.status(200).json({ 
            message: "Success", 
            note 
        });
    } catch (error) {
        next(error);
    }
});

//  Delete all notes
router.delete("/", auth, async (req, res, next) => {
    try {
        const result = await noteService.deleteAllUserNotes(req);

        if (result.deletedCount === 0) {
            return res.status(404).json({ message: "No notes found to delete" });
        }

        return res.status(200).json({ 
            message: "All your notes have been deleted successfully 🗑️", 
            count: result.deletedCount 
        });
    } catch (error) {
        next(error);
    }
});

export default router;