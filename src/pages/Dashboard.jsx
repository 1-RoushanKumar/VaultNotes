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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 backdrop-blur-sm bg-white/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-slate-700 to-slate-900 rounded-lg flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              </div>
              <h1 className="text-xl font-semibold text-slate-900">
                Private Vault
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-slate-600 hidden sm:block max-w-[200px] truncate">
                {user?.email}
              </span>
              <button
                onClick={signOut}
                className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all duration-200"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
          {/* Note Editor Sidebar */}
          <aside className="order-2 lg:order-1">
            <div className="lg:sticky lg:top-24">
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 transition-all duration-300 hover:shadow-md">
                <h2 className="text-lg font-semibold text-slate-900 mb-5 flex items-center gap-2">
                  {editingNoteId ? (
                    <>
                      <svg
                        className="w-5 h-5 text-blue-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                        />
                      </svg>
                      Edit Note
                    </>
                  ) : (
                    <>
                      <svg
                        className="w-5 h-5 text-slate-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 4v16m8-8H4"
                        />
                      </svg>
                      New Note
                    </>
                  )}
                </h2>

                <div className="space-y-4">
                  <div>
                    <input
                      type="text"
                      placeholder="Note title"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-all duration-200 placeholder-slate-400"
                    />
                  </div>

                  <div>
                    <textarea
                      placeholder="Write your thoughts..."
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      rows={8}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-all duration-200 resize-none placeholder-slate-400"
                    ></textarea>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      onClick={addNote}
                      className="flex-1 py-3 bg-slate-900 text-white rounded-lg hover:bg-slate-800 active:scale-[0.98] transition-all duration-200 text-sm font-medium shadow-sm"
                    >
                      {editingNoteId ? "Update Note" : "Save to Vault"}
                    </button>

                    {editingNoteId && (
                      <button
                        onClick={() => {
                          setEditingNoteId(null);
                          setTitle("");
                          setContent("");
                        }}
                        className="px-5 py-3 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 active:scale-[0.98] transition-all duration-200 text-sm font-medium"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Notes List */}
          <main className="order-1 lg:order-2">
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-slate-900 mb-1">
                My Notes
              </h2>
              <p className="text-sm text-slate-500">
                {notes.length} {notes.length === 1 ? "note" : "notes"} in your
                vault
              </p>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-20">
                <div className="text-center">
                  <div className="w-12 h-12 border-4 border-slate-200 border-t-slate-900 rounded-full animate-spin mx-auto mb-4"></div>
                  <p className="text-slate-500">Loading your notes...</p>
                </div>
              </div>
            ) : notes.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-xl border-2 border-dashed border-slate-200">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-slate-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-slate-900 mb-2">
                  No notes yet
                </h3>
                <p className="text-slate-500 text-sm">
                  Create your first note to get started
                </p>
              </div>
            ) : (
              <div className="grid gap-4">
                {notes.map((note) => (
                  <div
                    key={note.id}
                    className="group bg-white rounded-xl shadow-sm border border-slate-200 p-6 transition-all duration-300 hover:shadow-lg hover:border-slate-300"
                  >
                    <div className="flex justify-between items-start gap-4 mb-3">
                      <h3 className="text-lg font-semibold text-slate-900 flex-1 leading-tight">
                        {note.title || "Untitled Note"}
                      </h3>

                      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-200">
                        <button
                          onClick={() => handleEditClick(note)}
                          className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
                          title="Edit Note"
                        >
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                            />
                          </svg>
                        </button>

                        <button
                          onClick={() => deleteNote(note.id)}
                          className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200"
                          title="Delete Note"
                        >
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                            />
                          </svg>
                        </button>
                      </div>
                    </div>

                    <p className="text-slate-600 whitespace-pre-wrap leading-relaxed mb-4">
                      {note.content}
                    </p>

                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <svg
                        className="w-3.5 h-3.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                      {new Date(note.created_at).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
