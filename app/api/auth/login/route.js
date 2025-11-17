import { readJSON } from "@/lib/jsonDB";

export async function POST(req) {
  try {
    const { username, password } = await req.json();
    const users = await readJSON("users.json");
    const user = users.find(u => u.username === username && u.password === password);

    if (!user) {
      return Response.json({ error: "Invalid credentials" }, { status: 401 });
    }

    // للبساطة نرسل info بدون JWT
    return Response.json({ success: true, user: { username: user.username } });
  } catch (err) {
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}
