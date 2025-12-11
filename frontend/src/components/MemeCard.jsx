import React from "react";
import API from "../utils/api";
import { Link } from "react-router-dom";

export default function MemeCard({ meme, refresh }) {
  const imageSrc = meme.image_url?.startsWith("http")
    ? meme.image_url
    : import.meta.env.VITE_API_URL + meme.image_url;

  const react = async () => {
    try {
      await API.post("/api/reactions", { meme_id: meme.id, reaction_type: "like" });
      refresh();
    } catch (err) {
      alert("Login required to react!");
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:-translate-y-1 hover:shadow-xl transition p-3">
      <Link to={`/meme/${meme.id}`}>
        <img
          src={imageSrc}
          className="rounded-xl w-full h-60 object-cover"
          alt={meme.title}
        />
      </Link>

      <div className="mt-3">
        <h3 className="font-bold text-lg">{meme.title}</h3>
        <p className="text-gray-500 dark:text-gray-300 text-sm">{meme.caption}</p>

        <div className="flex justify-between items-center mt-3">
          <span className="text-sm text-gray-500">❤️ {meme.reactions_count}</span>

          <button
            onClick={react}
            className="bg-pink-600 text-white px-3 py-1 rounded-full text-sm hover:bg-pink-700 transition"
          >
            ❤️ React
          </button>
        </div>
      </div>
    </div>
  );
}
