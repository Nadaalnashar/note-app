// Create a React component with a form

import React, { useState } from 'react';
import './App.css';

function App() {
  const [notes, setNotes] = useState([]);
  const [noteTitle, setNoteTitle] = useState("");
  const [noteContent, setNoteContent] = useState("");
  const [error, setError] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!noteTitle.trim() || !noteContent.trim()) {
      setError("Both title and content are required.");
      return;
    }
    setNotes([...notes, { title: noteTitle, content: noteContent }]);
    setNoteTitle("");
    setNoteContent("");
    setError("");
  };

  const handleDeleteNote = (deleteIndex) => {
    setNotes(notes.filter((_, idx) => idx !== deleteIndex));
  };

  const handleEditClick = (idx) => {
    setEditIndex(idx);
    setEditTitle(notes[idx].title);
    setEditContent(notes[idx].content);
    setError("");
  };

  const handleEditSave = (idx) => {
    if (!editTitle.trim() || !editContent.trim()) {
      setError("Both title and content are required.");
      return;
    }
    const updatedNotes = notes.map((note, i) =>
      i === idx ? { title: editTitle, content: editContent } : note
    );
    setNotes(updatedNotes);
    setEditIndex(null);
    setEditTitle("");
    setEditContent("");
    setError("");
  };

  const handleEditCancel = () => {
    setEditIndex(null);
    setEditTitle("");
    setEditContent("");
    setError("");
  };

  return (
    <div className="App container py-5">
      <header className="mb-4">
        <h1 className="text-center">Notes App</h1>
        <div className="text-center text-muted">Total notes: {notes.length}</div>
      </header>
      <form onSubmit={handleAddNote} className="mb-4 row g-2 justify-content-center">
        <div className="col-12 col-md-4 mb-2">
          <input
            type="text"
            value={noteTitle}
            onChange={(e) => {
              setNoteTitle(e.target.value);
              if (error) setError("");
            }}
            placeholder="Title"
            className="form-control"
          />
        </div>
        <div className="col-12 col-md-4 mb-2">
          <input
            type="text"
            value={noteContent}
            onChange={(e) => {
              setNoteContent(e.target.value);
              if (error) setError("");
            }}
            placeholder="Content"
            className="form-control"
          />
        </div>
        <div className="col-auto mb-2">
          <button type="submit" className="btn btn-primary">Add Note</button>
        </div>
        {error && (
          <div className="col-12">
            <div className="alert alert-danger p-2 py-1 mb-0 text-center">{error}</div>
          </div>
        )}
      </form>
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 justify-content-center g-3">
        {notes.map((note, index) => (
          <div key={index} className="col d-flex">
            <div className="card shadow-sm h-100 flex-fill w-100">
              <div className="card-body">
                {editIndex === index ? (
                  <>
                    <input
                      type="text"
                      className="form-control mb-2"
                      value={editTitle}
                      onChange={e => setEditTitle(e.target.value)}
                      placeholder="Title"
                    />
                    <input
                      type="text"
                      className="form-control mb-2"
                      value={editContent}
                      onChange={e => setEditContent(e.target.value)}
                      placeholder="Content"
                    />
                    <button className="btn btn-success btn-sm me-2" onClick={() => handleEditSave(index)}>
                      Save
                    </button>
                    <button className="btn btn-secondary btn-sm" onClick={handleEditCancel}>
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <h5 className="card-title">{note.title}</h5>
                    <p className="card-text">{note.content}</p>
                    <button className="btn btn-warning btn-sm me-2" onClick={() => handleEditClick(index)}>
                      Edit
                    </button>
                    <button className="btn btn-danger btn-sm mt-2" onClick={() => handleDeleteNote(index)}>
                      Delete
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;

