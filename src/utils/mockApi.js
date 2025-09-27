// src/utils/mockApi.js
let notes = JSON.parse(localStorage.getItem('notes') || '[]');

const delay = (ms) => new Promise(res => setTimeout(res, ms));

export const mockApi = {
  getNotes: async () => {
    await delay(500);
    return [...notes];
  },

  addNote: async (note) => {
    await delay(500);
    const newNote = {
      ...note,
      id: Date.now(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    notes.push(newNote);
    return newNote;
  },

  updateNote: async (id, updates) => {
    await delay(500);
    const index = notes.findIndex(note => note.id === id);
    if (index !== -1) {
      notes[index] = { ...notes[index], ...updates, updatedAt: new Date() };
      return notes[index];
    }
    throw new Error('Note not found');
  },

  deleteNote: async (id) => {
    await delay(500);
    const index = notes.findIndex(note => note.id === id);
    if (index !== -1) {
      return notes.splice(index, 1)[0];
    }
    throw new Error('Note not found');
  }
};