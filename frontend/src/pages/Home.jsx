import React, { useEffect, useState } from "react";
import API from "../utils/api";
import MemeForm from "../components/MemeForm";
import MemeCard from "../components/MemeCard";

export default function Home() {
  const [memes, setMemes] = useState([]);
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("");
  const sampleMemes = [
  {
    id: "s1",
    title: "AI Be Like",
    caption: "I do not sleep. I wait.",
    reactions_count: 12,
    image_url: "https://i.imgflip.com/30b1gx.jpg"
  },
  {
    id: "s2",
    title: "Programmer Life",
    caption: "Works on my machine!",
    reactions_count: 22,
    image_url: "https://i.imgflip.com/1bij.jpg"
  }
];


  async function load() {
    try {
      const res = await API.get("/api/memes", { params: { q, sort } });
      setMemes(res.data);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => { load(); }, []);

  return (
    <div className="max-w-6xl mx-auto p-4">
      <div className="flex gap-2 mb-4">
        <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Search..." className="flex-1 p-2 border rounded" />
        <select value={sort} onChange={(e)=>setSort(e.target.value)} className="p-2 border rounded">
          <option value="">Newest</option>
          <option value="trending">Trending</option>
        </select>
        <button onClick={load} className="px-3 py-2 bg-indigo-600 text-white rounded">Search</button>
      </div>

      <MemeForm onCreated={load} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        {memes.map(m => <MemeCard key={m.id} meme={m} refresh={load} />)}
      </div>
    </div>
  );
}
