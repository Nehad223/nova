// app/api/projects/route.js
import clientPromise from "@/lib/mongodb";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route"; // relative path may vary

export async function GET(req) {
  const url = new URL(req.url);
  const type = url.searchParams.get("type"); // e.g. "website"
  const q = url.searchParams.get("q") || "";

  const client = await clientPromise;
  const db = client.db();
  const coll = db.collection("projects");

  const filter = {};
  if (type) filter.projectType = type; // note: our saved field is array; adjust query below
  if (q) filter.name = { $regex: q, $options: "i" };

  // if projectType stored as array, we query with $in
  const finalFilter = {};
  if (type) finalFilter.projectType = { $in: [type] };
  if (q) finalFilter.name = { $regex: q, $options: "i" };

  const projects = await coll.find(finalFilter).sort({ createdAt: -1 }).toArray();

  return new Response(JSON.stringify(projects), { status: 200 });
}

export async function POST(req) {
  // POST should be allowed only for authenticated admin
  const session = await getServerSession(authOptions);
  if (!session || session.user?.role !== "admin") {
    return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
  }

  const body = await req.json();
  // basic validation
  const {
    name,
    shortDiscription,
    longDiscription,
    projectType,
    tags,
    githubUrl,
    experienceUrl,
    photos, // front sends `photos` array (your AddProjectModal uses `photos`)
  } = body;

  if (!name || !shortDiscription || !longDiscription) {
    return new Response(JSON.stringify({ error: "Missing fields" }), { status: 400 });
  }

  const client = await clientPromise;
  const db = client.db();
  const coll = db.collection("projects");

  const now = new Date();
  const newDoc = {
    name,
    shortDiscription,
    longDiscription,
    projectType: Array.isArray(projectType) ? projectType : [projectType],
    tags: Array.isArray(tags) ? tags : [],
    githubUrl: githubUrl || null,
    experienceUrl: experienceUrl || null,
    photos: Array.isArray(photos) ? photos : [],
    createdAt: now,
    updatedAt: now,
  };

  const result = await coll.insertOne(newDoc);
  newDoc._id = String(result.insertedId);

  return new Response(JSON.stringify(newDoc), { status: 201 });
}
