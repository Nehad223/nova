import { readJSON, writeJSON } from "@/lib/jsonDB";

export async function POST(request) {
  try {
    const body = await request.json();
    const projects = await readJSON("projects.json");

    // احصل على أكبر ID موجود وأضف 1
    const maxId = projects.length ? Math.max(...projects.map(p => p.id)) : 0;
    const newId = maxId + 1;

    const newProject = { id: newId, ...body };

    projects.push(newProject);
    await writeJSON("projects.json", projects);

    return new Response(JSON.stringify({ success: true, project: newProject }), {
      status: 201,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("POST error:", err);
    return new Response(JSON.stringify({ error: "failed to save" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
