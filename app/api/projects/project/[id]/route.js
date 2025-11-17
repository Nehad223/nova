import { readJSON, writeJSON } from "@/lib/jsonDB";

export async function DELETE(req, { params }) {
  try {
    const projects = await readJSON("projects.json");
    const idToDelete = Number(params.id); // أو String حسب شكل id عندك

    const filtered = projects.filter((p) => p.id !== idToDelete);

    // احفظ المشاريع بعد الحذف
    await writeJSON("projects.json", filtered);

    return new Response(JSON.stringify({ success: true }), { status: 200 });
  } catch (err) {
    console.error(err);
    return new Response("حدث خطأ أثناء حذف المشروع", { status: 500 });
  }
}
