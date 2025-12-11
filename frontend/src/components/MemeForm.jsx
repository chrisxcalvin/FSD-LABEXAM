import React, { useState } from "react";
import API from "../utils/api";

export default function MemeForm({ onCreated }) {
  const [title, setTitle] = useState("");
  const [caption, setCaption] = useState("");
  const [category, setCategory] = useState("");
  const [file, setFile] = useState(null);

  const submit = async (e) => {
    e.preventDefault();

    if (!caption) return alert("Caption required!");

    const fd = new FormData();
    fd.append("title", title);
    fd.append("caption", caption);
    fd.append("category", category);
    if (file) fd.append("image", file);

    try {
      await API.post("/api/memes", fd);
      setTitle(""); setCaption(""); setCategory(""); setFile(null);
      onCreated();
    } catch (err) {
      alert("Failed to upload meme.");
    }
  };

  return (
    <form onSubmit={submit} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
      <h2 className="text-xl font-bold mb-3">Upload Meme</h2>

      <input value={title} onChange={e => setTitle(e.target.value)}
        placeholder="Title"
        className="input mb-3"
      />

      <textarea
        value={caption}
        onChange={e => setCaption(e.target.value)}
        placeholder="Caption (max 140)"
        maxLength={140}
        className="input mb-3 h-20"
      />

      <input value={category} onChange={e => setCategory(e.target.value)}
        placeholder="Category"
        className="input mb-3"
      />

      <input type="file" className="mb-4" onChange={e => setFile(e.target.files[0])} />

      <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
        Post Meme
      </button>
    </form>
  );
}
