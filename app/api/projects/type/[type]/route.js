import { readJSON } from "@/lib/jsonDB";

export async function GET(request) {
  try {
    // اقرأ المشاريع من JSON
    const projects = await readJSON("projects.json");
    console.log("Projects loaded:", projects);

    // التقط النوع من آخر جزء في الـ URL
    const url = new URL(request.url);
    const paths = url.pathname.split('/');
    const type = paths[paths.length - 1]?.toLowerCase().trim();
    console.log("Type detected:", type);

    // إذا لم يُرسل type، أرجع كل المشاريع
    if (!type) {
      return new Response(JSON.stringify(projects), {
        headers: { "Content-Type": "application/json" },
      });
    }

    // فلترة المشاريع حسب projectType مع trim وحماية من null
    const filtered = projects.filter((p) =>
      Array.isArray(p.projectType) &&
      p.projectType.some(
        (t) => typeof t === "string" && t.toLowerCase().trim() === type
      )
    );

    return new Response(JSON.stringify(filtered), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("Error reading projects.json:", err);
    return new Response(JSON.stringify({ error: "Failed to read projects" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
