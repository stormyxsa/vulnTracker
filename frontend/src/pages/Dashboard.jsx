import React, { useEffect, useState } from "react";
import { api } from "../api";
import { useAuth } from "../auth";
import { Link } from "react-router-dom";
import ProjectCard from "../components/ProjectCard";

export default function Dashboard() {
  const { token, user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");

  useEffect(() => {
    api("/projects/", { token }).then(setProjects);
  }, [token]);

  const create = async (e) => {
    e.preventDefault();
    const p = await api("/projects/", { method: "POST", body: { name, description: desc }, token });
    setProjects([p, ...projects]);
    setName(""); setDesc("");
  };

  return (
    <div className="max-w-5xl mx-auto px-4 mt-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Welcome{user ? `, ${user.email}` : ""}</h1>
        <Link to="/projects" className="underline">All Projects</Link>
      </div>

      <form onSubmit={create} className="mt-4 bg-white p-4 rounded-2xl border shadow flex flex-col gap-2">
        <h2 className="font-medium">Create Project</h2>
        <input className="border rounded-xl p-2" placeholder="Project name" value={name} onChange={e=>setName(e.target.value)} />
        <textarea className="border rounded-xl p-2" placeholder="Description" value={desc} onChange={e=>setDesc(e.target.value)} />
        <button className="self-start bg-gray-900 text-white rounded-xl px-3 py-1.5">Create</button>
      </form>

      <div className="grid md:grid-cols-2 gap-4 mt-6">
        {projects.map(p => <ProjectCard key={p.id} project={p} />)}
      </div>
    </div>
  );
}
