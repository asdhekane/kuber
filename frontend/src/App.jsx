import { useEffect, useState } from 'react';
import axios from "axios";
import React from 'react';

function App() {
  const [notes, setNotes] = useState([]);
  const [form, setForm] = useState({ title: "", content: "" });

  const fetchNotes = async () => {
    const res = await axios.get("/api/notes");
    setNotes(res.data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const addNote = async () => {
    await axios.post("/api/notes", form);
    setForm({ title: "", content: "" });
    fetchNotes();
  };

  return (
    <div>
      <h1>Notes App</h1>
      <input placeholder="title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
      <textarea placeholder="content" value={form.content} onChange={e => setForm({ ...form, content: e.target.value })}></textarea>
      <button onClick={addNote}>Add</button>
      <ul>{notes.map((n, i) => <li key={i}><b>{n.title}</b>: {n.content}</li>)}</ul>
    </div>
  );
}

export default App;
