import Note from "../models/Note.js";

 export async function getAllNotes(req, res){
    try {
      const notes = await Note.find()
      res.status(200).json(notes) 
    } catch (error) {
        console.error("Get controller notes error", error)
        res.status(500) .json({message:"Internal Server error"})
    }
}

export async function getById(req,res){
  try {
    const note = await Note.findById(req.params.id)
    if(!note) return res.status(404).json({message:"not not found"});
    res.json(note)
  } catch (error) {
    console.error("Get controller notes error", error)
    res.status(500).json({message:"Internal Server error"})
  }
}

export async function createNote(req, res){
    try {
        const {title,content} = req.body
        const newNote = new Note({title,content});

        await newNote.save();
        res.status(201).json({message:"Note created successfully"});
    } catch (error) {
        console.error("Error is creatNote controller", error);
        res.status(500).json({message:"Internal server error"});
    }
}

export async function updateNote(req, res){
    try {
        const {title,content} = req.body
      const updateNote = await  Note.findByIdAndUpdate(
        req.params.id,
        {title,content},
        {
          new : true
        }
      );
        if(!updateNote){
          res.status(404).json({message:"note not found"})
        }
        res.status(200).json(updateNote)
    } catch (error) {
        console.error("Error is updateNote controller", error);
        res.status(500).json({message:"Internal server error"});
    }
}

export async function deleteNote(req, res){
    try {
    const deleteNote = await  Note.findByIdAndDelete(req.params.id)
    if(!deleteNote){
      res.status(404).json({message:"note not found"})
    }
    res.status(200).json(deleteNote)
  } catch (error) {
      
    }
}