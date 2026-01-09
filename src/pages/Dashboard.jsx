import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";

const Dashboard = () => {
  const { signOut, user } = useAuth();
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);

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
        {/* Create Note Section (Left/Top) */}
        <aside>
          <form
            onSubmit={addNote}
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 sticky top-6"
          >
            <h2 className="text-lg font-semibold mb-4">New Note</h2>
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
              <button
                type="submit"
                className="w-full py-2 bg-black text-white rounded hover:bg-gray-800 transition text-sm font-medium"
              >
                Save to Vault
              </button>
            </div>
          </form>
        </aside>

        {/* Notes Grid (Right/Bottom) */}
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
