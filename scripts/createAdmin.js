// scripts/createAdmin.js
import clientPromise from "../lib/mongodb.js";
import bcrypt from "bcryptjs";
async function run() {
  const client = await clientPromise;
  const db = client.db();
  const users = db.collection("users");

  const email = "admin@novatech.com";
  const plain = "SuperSecret123"; // غيّرها
  const hashed = await bcrypt.hash(plain, 10);

  const exists = await users.findOne({ email });
  if (exists) {
    console.log("Admin already exists");
    process.exit(0);
  }

  await users.insertOne({ email, password: hashed, role: "admin", name: "Admin" });
  console.log("Admin created:", email);
  process.exit(0);
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
