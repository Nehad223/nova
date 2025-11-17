// app/api/projects/[id]/route.js
import { readJSON, writeJSON } from "@/lib/jsonDB";

export async function PATCH(request, context) {
  try {
    const { id } = await context.params; // <-- هون التصحيح

    const body = await request.json();
    console.log("PATCH body:", body);

    const projects = await readJSON("projects.json");
    console.log("Projects before update:", projects);

    const idx = projects.findIndex(p => p.id.toString() === id.toString());
    if (idx === -1) {
      return new Response(JSON.stringify({ error: "Project not found" }), {
        status: 404,
        headers: { "Content-Type": "application/json" },
      });
    }

    projects[idx] = {
      ...projects[idx],
      name: body.name ?? projects[idx].name,
      shortDiscription: body.shortDiscription ?? projects[idx].shortDiscription,
      longDiscription: body.longDiscription ?? projects[idx].longDiscription,
      githubUrl: body.githubUrl ?? projects[idx].githubUrl,
      experienceUrl: body.experienceUrl ?? projects[idx].experienceUrl,
      tags: body.tags ?? projects[idx].tags,
      photos: body.photos ?? projects[idx].photos,
      projectType: body.projectType ?? projects[idx].projectType,
    };

    await writeJSON("projects.json", projects);

    return new Response(JSON.stringify({ success: true, project: projects[idx] }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });

  } catch (err) {
    console.error("PATCH error:", err);
    return new Response(JSON.stringify({ error: "Error updating project" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
export async function DELETE(request, context) {
  try {
    const { id } = await context.params;

    const projects = await readJSON("projects.json");

    const idx = projects.findIndex(p => p.id.toString() === id.toString());
    if (idx === -1) {
      return new Response(JSON.stringify({ error: "Project not found" }), {
        status: 404,
        headers: { "Content-Type": "application/json" },
      });
    }

    projects.splice(idx, 1);
    await writeJSON("projects.json", projects);

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });

  } catch (err) {
    console.error("DELETE error:", err);
    return new Response(JSON.stringify({ error: "Error deleting project" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
