import React, { useState } from "react";

export default function NoteCard({ note, onDelete, onEdit, selectedNote }) {
  const [showEditPopup, setShowEditPopup] = useState(false); // For edit button
  const [showViewPopup, setShowViewPopup] = useState(false); // For card click

  const isEditing = selectedNote?._id === note._id;

  // Handle Edit button click
  const handleEdit = (e) => {
    e.stopPropagation(); // Prevent card click
    setShowEditPopup(true);

    setTimeout(() => {
      setShowEditPopup(false);
      onEdit(note); // Load note into form
    }, 2000); // 2s popup
  };

  // Handle card click (view note)
  const handleView = () => {
    setShowViewPopup(true);
  };

  return (
    <>
      <div
        className="bg-white p-5 rounded-xl border border-gray-200 shadow hover:shadow-lg transition cursor-pointer relative"
        onClick={handleView}
      >
        <h3 className="font-semibold text-lg">{note.title}</h3>
        <p className="text-gray-600 text-sm line-clamp-2">{note.content}</p>

        {/* Hide buttons if currently being edited */}
        {!isEditing && (
          <div className="flex gap-3 absolute top-3 right-3">
            <button
              className="text-xs text-blue-600"
              onClick={handleEdit}
            >
              Edit
            </button>

            <button
              className="text-xs text-red-600"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(note._id);
              }}
            >
              Delete
            </button>
          </div>
        )}
      </div>

      {/* Edit Popup */}
      {showEditPopup && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white px-6 py-4 rounded-xl shadow-xl text-center">
            <p className="font-semibold text-lg">Go To See Edit Form...</p>
            <p className="text-gray-500 text-sm mt-1">Please wait...</p>
          </div>
        </div>
      )}

      {/* View Popup */}
      {showViewPopup && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-white px-6 py-4 rounded-xl shadow-xl w-full max-w-md">
            <h2 className="font-bold text-xl">{note.title}</h2>
            <p className="text-gray-700 mt-2 whitespace-pre-wrap">{note.content}</p>
            {note.tags?.length > 0 && (
              <p className="text-gray-500 mt-2">
                <strong>Tags:</strong> {note.tags.join(", ")}
              </p>
            )}
            <div className="flex justify-end gap-3 mt-4">
              <button
                className="px-4 py-2 border rounded-lg text-blue-600 hover:bg-gray-100  transition"
                onClick={() => setShowViewPopup(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
