import React, { useEffect, useState } from "react";
import API from "../services/api";
import NoteCard from "../components/NoteCard";

export default function Dashboard() {
  const [notes, setNotes] = useState([]);
  const [q, setQ] = useState("");
  const [form, setForm] = useState({ title: "", content: "", tags: "" });
  const [selectedNote, setSelectedNote] = useState(null);
  const [loadingSubmit, setLoadingSubmit] = useState(false);
  const [loadingSearch, setLoadingSearch] = useState(false);

  async function fetchNotes(searchQuery = q) {
    setLoadingSearch(true);
    try {
      const res = await API.get("/notes", { params: searchQuery ? { q: searchQuery } : {} });
      setNotes(res.data);
    } catch (err) {
      console.error(err);
    }
    setTimeout(() => setLoadingSearch(false), 500); // small delay for spinner effect
  }

  useEffect(() => {
    fetchNotes();
  }, []);

  useEffect(() => {
    if (selectedNote) {
      setForm({
        title: selectedNote.title,
        content: selectedNote.content,
        tags: (selectedNote.tags || []).join(", "),
      });
    }
  }, [selectedNote]);

  async function submit(e) {
    e.preventDefault();
    setLoadingSubmit(true);

    const data = {
      title: form.title,
      content: form.content,
      tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
    };

    try {
      if (selectedNote) {
        await API.put(`/notes/${selectedNote._id}`, data);
        setSelectedNote(null);
      } else {
        await API.post("/notes", data);
      }

      setTimeout(() => {
        setForm({ title: "", content: "", tags: "" });
        fetchNotes();
        setLoadingSubmit(false);
      }, 1000); // simulate 1s loading effect
    } catch (err) {
      console.error(err);
      setLoadingSubmit(false);
    }
  }

  async function remove(id) {
    if (!confirm("Delete note?")) return;
    await API.delete(`/notes/${id}`);
    fetchNotes();
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8 p-4">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold tracking-tight text-gray-800">
          Your Notes
        </h2>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
        {/* Create / Edit Form */}
        <div className="col-span-1 md:col-span-2 h-[45vh] bg-white shadow-lg p-6 rounded-xl border">
          <form onSubmit={submit} className="space-y-4">
            <div className="flex flex-col md:flex-row gap-4">
              <input
                className="p-3 border rounded-lg flex-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Title"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
              />
              <input
                className="p-3 border rounded-lg flex-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Tags (comma-separated)"
                value={form.tags}
                onChange={(e) => setForm({ ...form, tags: e.target.value })}
              />
            </div>

            <textarea
              className="w-full p-3 border rounded-lg h-32 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Content"
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
            />

            <div className="flex gap-3 items-center">
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow-md transition flex items-center gap-2"
                disabled={loadingSubmit}
              >
                {loadingSubmit && (
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                )}
                {selectedNote ? "Update Note" : "Create Note"}
              </button>

              {selectedNote && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedNote(null);
                    setForm({ title: "", content: "", tags: "" });
                  }}
                  className="px-4 py-2 border rounded-lg text-gray-600 hover:bg-gray-100 transition"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Notes List */}
        <div className="col-span-1 sm:col-span-2 lg:col-span-3 space-y-6 overflow-y-auto pr-3 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-gray-400">
          {/* Search */}
          <div className="flex items-center gap-3">
            <input
              placeholder="Search notes..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="px-4 py-3 w-full bg-gray-50 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 transition"
            />
            <button
              onClick={() => fetchNotes()}
              className="px-5 py-3 bg-blue-600 text-white rounded-xl font-medium shadow hover:bg-blue-700 transition flex items-center gap-2"
              disabled={loadingSearch}
            >
              {loadingSearch && (
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              )}
              Search
            </button>
          </div>

          {/* Notes Grid */}
          <div className="grid md:grid-cols-2 gap-5">
            {notes.map((n) => (
              <NoteCard
                key={n._id}
                note={n}
                onDelete={remove}
                onEdit={setSelectedNote}
                selectedNote={selectedNote}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
