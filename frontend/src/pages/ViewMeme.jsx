import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../utils/api";

export default function ViewMeme(){
  const { id } = useParams();
  const [meme, setMeme] = useState(null);

  useEffect(()=> {
    async function load(){ 
      try {
        const res = await API.get(`/api/memes/${id}`);
        setMeme(res.data);
      } catch(err) {
        console.error(err);
      }
    }
    load();
  }, [id]);

  if (!meme) return <div className="p-4">Loading...</div>;
  const imageSrc = meme.image_url?.startsWith("http") ? meme.image_url : (import.meta.env.VITE_API_URL || "http://localhost:5000") + meme.image_url;

  return (
    <div className="max-w-3xl mx-auto p-4">
      <img src={imageSrc} alt={meme.title} className="w-full h-auto rounded" />
      <h1 className="text-2xl mt-4">{meme.title}</h1>
      <p className="mt-2">{meme.caption}</p>
      <p className="mt-2 text-sm text-gray-500">By {meme.uploader_username}</p>
    </div>
  );
}
