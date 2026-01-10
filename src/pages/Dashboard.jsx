import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";

const Dashboard = () => {
  const { signOut, user } = useAuth();
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [editingNoteId, setEditingNoteId] = useState(null);

  //Fetch notes on load from supabase
  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    // Making sure only fetch notes for the logged-in user
    setLoading(true);
    const { data, error } = await supabase
      .from("notes")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) console.error("Error fetching notes:", error);
    else setNotes(data);
    setLoading(false);
  };

  //Here we can add a new note
  const addNote = async (e) => {
    e.preventDefault();
    if (!title && !content) return;

    if (editingNoteId) {
      // Update existing note
      const { error } = await supabase
        .from("notes")
        .update({ title, content })
        .eq("id", editingNoteId);

      if (error) {
        console.error("Error updating note:", error);
      } else {
        setNotes(
          notes.map((note) =>
            note.id === editingNoteId ? { ...note, title, content } : note
          )
        );
        setEditingNoteId(null);
        setTitle("");
        setContent("");
      }
    } else {
      // Create new note
      const { data, error } = await supabase
        .from("notes")
        .insert([{ title, content }])
        .select();

      if (error) {
        console.error("Error adding note:", error);
      } else {
        setNotes([data[0], ...notes]);
        setTitle("");
        setContent("");
      }
    }
  };

  //Remove a note
  const deleteNote = async (id) => {
    const { error } = await supabase.from("notes").delete().eq("id", id);

    if (error) {
      console.error("Error deleting note:", error);
    } else {
      setNotes(notes.filter((note) => note.id !== id));
    }
  };

  const handleEditClick = (note) => {
    setTitle(note.title);
    setContent(note.content);
    setEditingNoteId(note.id);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      {/* Header */}
      <nav className="flex items-center justify-between p-6 bg-white border-b border-gray-200">
        <h1 className="text-xl font-bold tracking-tight">Private Vault</h1>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-500 hidden sm:block">
            {user?.email}
          </span>
          <button
            onClick={signOut}
            className="text-sm font-medium text-red-600 hover:text-red-800 transition"
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto p-6 grid gap-8 md:grid-cols-[350px_1fr]">
        <aside>
          <form
            onSubmit={addNote}
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 sticky top-6"
          >
            <h2 className="text-lg font-semibold mb-4">
              {editingNoteId ? "Edit Note" : "New Note"}
            </h2>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full p-2 border-b border-gray-200 focus:border-black focus:outline-none bg-transparent transition"
              />
              <textarea
                placeholder="Write your thoughts..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={6}
                className="w-full p-2 border-b border-gray-200 focus:border-black focus:outline-none bg-transparent resize-none transition"
              ></textarea>

              {/* --- UPDATED BUTTONS SECTION --- */}
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 py-2 bg-black text-white rounded hover:bg-gray-800 transition text-sm font-medium"
                >
                  {editingNoteId ? "Update Note" : "Save to Vault"}
                </button>

                {/* Cancel Button - Only visible when editing */}
                {editingNoteId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingNoteId(null);
                      setTitle("");
                      setContent("");
                    }}
                    className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition text-sm font-medium"
                  >
                    Cancel
                  </button>
                )}
              </div>
              {/* --- END UPDATED BUTTONS --- */}
            </div>
          </form>
        </aside>

        <main className="space-y-4">
          <h2 className="text-lg font-semibold mb-2">My Notes</h2>

          {loading ? (
            <p className="text-gray-400 animate-pulse">Loading vault...</p>
          ) : notes.length === 0 ? (
            <div className="text-center py-10 text-gray-400">
              <p>Your vault is empty.</p>
              <p className="text-sm">
                Write something on the left to get started.
              </p>
            </div>
          ) : (
            <div className="grid gap-4">
              {notes.map((note) => (
                <div
                  key={note.id}
                  className="group bg-white p-6 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-bold text-gray-900">
                      {note.title || "Untitled"}
                    </h3>

                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition">
                      {/* Edit Button */}
                      <button
                        onClick={() => handleEditClick(note)}
                        className="text-gray-400 hover:text-blue-600"
                        title="Edit Note"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                        </svg>
                      </button>

                      <button
                        onClick={() => deleteNote(note.id)}
                        className="text-gray-300 hover:text-red-500 transition opacity-0 group-hover:opacity-100"
                        title="Delete Note"
                      >
                        {/* Simple Trash Icon */}
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polyline points="3 6 5 6 21 6"></polyline>
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        </svg>
                      </button>
                    </div>
                  </div>
                  <p className="text-gray-600 whitespace-pre-wrap">
                    {note.content}
                  </p>
                  <div className="mt-4 text-xs text-gray-400 font-mono">
                    {new Date(note.created_at).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
