import React, { useEffect, useState } from "react";
import { api } from "../api";
import { useAuth } from "../auth";
import ProjectCard from "../components/ProjectCard";

export default function Projects() {
  const { token } = useAuth();
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    api("/projects/", { token }).then(setProjects);
  }, [token]);

  return (
    <div className="max-w-5xl mx-auto px-4 mt-6">
      <h1 className="text-2xl font-semibold">Projects</h1>
      <div className="grid md:grid-cols-2 gap-4 mt-6">
        {projects.map(p => <ProjectCard key={p.id} project={p} />)}
      </div>
    </div>
  );
}
