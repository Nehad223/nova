'use client';
import './login.css';
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const [username, setUsername] = useState(""); // بدل password فقط
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const submit = async (e: any) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("/api/auth/login", { // الرابط الجديد
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data?.error || "خطأ في تسجيل الدخول");
        return;
      }

      // ✅ بسيطة: نخزن username بالكوكي فقط
      document.cookie = `admin_user=${data.user.username}; path=/; max-age=3600`; // ساعة واحدة

      router.push("/admin"); // تحويل للأدمن
    } catch (e) {
      console.log("ERROR:", e);
      setError("حدث خطأ، حاول لاحقاً");
    }
  };

  return (
    <div className="container">
      <div className="box">
        <img src="/Logo.png" className="logo" alt="Logo" />
        <h1 className="title">Novatech</h1>

        <form onSubmit={submit}>
          <input
            type="text"
            placeholder="اسم المستخدم"
            className="input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="كلمة السر"
            className="input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {error && <p className="error">{error}</p>}
          <button type="submit" className="button">دخول</button>
        </form>
      </div>
    </div>
  );
}
