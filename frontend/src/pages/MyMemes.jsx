import React, { useEffect, useState } from "react";
import API from "../utils/api";
import MemeCard from "../components/MemeCard";

export default function MyMemes(){
  const [memes, setMemes] = useState([]);
  async function load(){ 
    try {
      const res = await API.get("/api/memes/mine");
      setMemes(res.data);
    } catch(err) {
      console.error(err);
    }
  }
  useEffect(()=>{ load(); }, []);
  return (
    <div className="max-w-4xl mx-auto p-4">
      <h2 className="text-xl mb-4">My Memes</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {memes.map(m => <MemeCard key={m.id} meme={m} refresh={load} />)}
      </div>
    </div>
  );
}
