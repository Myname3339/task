import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('notes');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  const addNote = () => {
    setNotes(prev => [...prev, '']);
  };

  const updateNote = (index, value) => {
    const updated = [...notes];
    updated[index] = value;
    setNotes(updated);
  };

  const deleteNote = (index) => {
    const filtered = notes.filter((_, i) => i !== index);
    setNotes(filtered);
  };

  return (
    <div className="app">
      <button className="add" onClick={addNote}>
        <i className="fas fa-plus"></i> Add note
      </button>

      {notes.map((text, index) => (
        <Note key={index} text={text} onChange={(value) => updateNote(index, value)} onDelete={() => deleteNote(index)} />
      ))}
    </div>
  );
}

function Note({ text, onChange, onDelete }) {
  const [isEditing, setIsEditing] = useState(!text);

  return (
    <div className="note">
      <div className="tools">
        <button className="edit" onClick={() => setIsEditing(!isEditing)}>
          <i className="fas fa-edit"></i>
        </button>
        <button className="delete" onClick={onDelete}>
          <i className="fas fa-trash-alt"></i>
        </button>
      </div>

      {isEditing ? (
        <textarea value={text} onChange={(e) => onChange(e.target.value)} ></textarea>
      ) : (
        <div className="main" dangerouslySetInnerHTML={{ __html: marked(text) }} ></div>
      )}
    </div>
  );
}

export default App;
