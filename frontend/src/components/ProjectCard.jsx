import React from "react";
import { Link } from "react-router-dom";

export default function ProjectCard({ project }) {
  return (
    <Link to={`/projects/${project.id}`} className="block bg-white p-4 rounded-2xl shadow-sm border">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">{project.name}</h3>
        <span className="text-xs text-gray-500">#{project.id}</span>
      </div>
      <p className="text-sm text-gray-600 mt-2 line-clamp-2">{project.description}</p>
    </Link>
  );
}
