import React, { useEffect, useState } from "react";
import { api } from "../api";
import { useAuth } from "../auth";
import { useParams, Link, useNavigate } from "react-router-dom";

export default function ProjectDetail() {
  const { projectId } = useParams();
  const { token } = useAuth();
  const [project, setProject] = useState(null);
  const [findings, setFindings] = useState([]);
  const [title, setTitle] = useState("");
  const [severity, setSeverity] = useState("Low");
  const [desc, setDesc] = useState("");
  const nav = useNavigate();

  useEffect(() => {
    api(`/projects/${projectId}`, { token }).then(setProject).catch(()=>nav("/"));
    api(`/findings/${projectId}`, { token }).then(setFindings);
  }, [projectId, token]);

  const add = async (e) => {
    e.preventDefault();
    const f = await api(`/findings/${projectId}`, { method: "POST", token, body: { title, severity, description: desc, status: "Open" } });
    setFindings([f, ...findings]);
    setTitle(""); setSeverity("Low"); setDesc("");
  };

  return (
    <div className="max-w-5xl mx-auto px-4 mt-6">
      <Link to="/" className="underline">← Back</Link>
      {project && (
        <div className="mt-4">
          <h1 className="text-2xl font-semibold">{project.name}</h1>
          <p className="text-gray-600">{project.description}</p>
        </div>
      )}

      <form onSubmit={add} className="mt-4 bg-white p-4 rounded-2xl border shadow flex flex-col gap-2">
        <h2 className="font-medium">Add Finding</h2>
        <input className="border rounded-xl p-2" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
        <select className="border rounded-xl p-2" value={severity} onChange={e=>setSeverity(e.target.value)}>
          <option>Low</option><option>Medium</option><option>High</option><option>Critical</option>
        </select>
        <textarea className="border rounded-xl p-2" placeholder="Description" value={desc} onChange={e=>setDesc(e.target.value)} />
        <button className="self-start bg-gray-900 text-white rounded-xl px-3 py-1.5">Create</button>
      </form>

      <div className="mt-6 grid gap-3">
        {findings.map(f => (
          <div key={f.id} className="bg-white p-4 rounded-2xl border">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold">{f.title}</h3>
                <p className="text-xs text-gray-500">Severity: {f.severity} • Status: {f.status}</p>
              </div>
              <span className="text-xs text-gray-500">#{f.id}</span>
            </div>
            <p className="text-sm text-gray-700 mt-2">{f.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
