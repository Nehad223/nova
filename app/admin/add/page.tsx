
import { useState } from "react";
import { CldUploadWidget, type CldUploadWidgetResults } from "next-cloudinary";
import { ToastContainer, toast } from 'react-toastify';
export default function Page() {
  const [form, setForm] = useState({
    name: "",
    shortDiscription: "",
    longDiscription: "",
    tags: [] as string[],
    githubUrl: "",
    experienceUrl: "",
    projectType: [] as string[],
    photos: [] as string[], // 🔹 صارت روابط بدل ملفات
  });

  const [tagInput, setTagInput] = useState("");
  const [loading, setLoading] = useState(false);

  // 🧱 تغيير الحقول النصية
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value, multiple, selectedOptions } = e.target as any;

    if (multiple) {
      const values = Array.from(selectedOptions, (opt: any) => opt.value);
      setForm((prev) => ({ ...prev, [name]: values }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  // 🏷️ إضافة وإزالة التاغز
  const addTag = () => {
    const clean = tagInput.trim();
    if (clean && !form.tags.includes(clean)) {
      setForm((prev) => ({ ...prev, tags: [...prev.tags, clean] }));
      setTagInput("");
    }
  };
  const removeTag = (tag: string) => {
    setForm((prev) => ({
      ...prev,
      tags: prev.tags.filter((t) => t !== tag),
    }));
  };

  // 🖼️ حذف صورة
  const removePhoto = (url: string) => {
    setForm((prev) => ({
      ...prev,
      photos: prev.photos.filter((u) => u !== url),
    }));
  };

  // 🚀 الإرسال
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name || !form.shortDiscription || !form.longDiscription) {
   
          toast.error("حصل خطأ أثناء ارسال الطلب، الرجاء المحاولة لاحقاً");
      
      return;
    }

    setLoading(true);

    try {
      const payload = {
        name: form.name,
        shortDiscription: form.shortDiscription,
        longDiscription: form.longDiscription,
        githubUrl: form.githubUrl,
        experienceUrl: form.experienceUrl,
        projectType: form.projectType,
        tags: form.tags,
        photos: form.photos, // 🔹 روابط Cloudinary
      };

      console.log("📤 Sending payload:", payload);

      const res = await fetch(
        "https://novatech66.pythonanywhere.com/projects/newpro/",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(`HTTP ${res.status}: ${errText}`);
      }

      const data = await res.json();
      console.log("✅ Response:", data);
     toast.success("تم ارسال الطلب بنجاح");

      setForm({
        name: "",
        shortDiscription: "",
        longDiscription: "",
        tags: [],
        githubUrl: "",
        experienceUrl: "",
        projectType: [],
        photos: [],
      });
      setTagInput("");
    } catch (err) {
      console.error("❌ Error submitting project:", err);
          toast.error("حصل خطأ أثناء ارسال الطلب، الرجاء المحاولة لاحقاً");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <ToastContainer rtl position="top-center" autoClose={3000} />
      <h1 className="text-2xl font-bold mb-4 text-center">إضافة مشروع جديد</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* 🧱 الحقول */}
        <input
          type="text"
          name="name"
          placeholder="اسم المشروع"
          value={form.name}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />
        <input
          type="text"
          name="shortDiscription"
          placeholder="وصف قصير"
          value={form.shortDiscription}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />
        <textarea
          name="longDiscription"
          placeholder="الوصف الكامل"
          value={form.longDiscription}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          rows={4}
          required
        />

        <select
          name="projectType"
          multiple
          value={form.projectType}
          onChange={handleChange}
          className="w-full border p-2 rounded h-32"
        >
          <option value="application">Application</option>
          <option value="website">Website</option>
          <option value="telegrambot">Telegram Bot</option>
          <option value="aimodel">AI Model</option>
        </select>

        <input
          type="text"
          name="githubUrl"
          placeholder="رابط GitHub"
          value={form.githubUrl}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />

        <input
          type="text"
          name="experienceUrl"
          placeholder="رابط تجربة المشروع"
          value={form.experienceUrl}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />

        {/* 🏷️ التاغز */}
        <div>
          <label className="block mb-1 font-medium">الكلمات المفتاحية:</label>
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              placeholder="أضف tag"
              className="flex-1 border p-2 rounded"
            />
            <button
              type="button"
              onClick={addTag}
              className="px-3 py-2 bg-blue-600 text-white rounded"
            >
              +
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {form.tags.map((tag, i) => (
              <span
                key={i}
                className="bg-gray-200 px-2 py-1 rounded text-sm flex items-center gap-1"
              >
                {tag}
                <button
                  type="button"
                  onClick={() => removeTag(tag)}
                  className="text-red-500 font-bold ml-1"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* 🖼️ رفع الصور من Cloudinary */}
        <div>
          <label className="block mb-1 font-medium">صور المشروع:</label>

          {/* ✨ التعديل: أضفت options بحيث يَسمح باختيار ورفع ملفات متعددة دفعة واحدة */}
<CldUploadWidget
  uploadPreset="unsigned_preset"
  options={{ multiple: true, maxFiles: 10 }}
  onSuccess={(results: any) => {
    // results.info.files موجود فقط لما تكون multiple:true
    if (results.info?.files) {
      const urls = results.info.files.map((file: any) => file.uploadInfo.secure_url);
      setForm((prev) => ({
        ...prev,
        photos: [...prev.photos, ...urls],
      }));
    } else if (results.info?.secure_url) {
      // في حال رفع صورة واحدة فقط
      setForm((prev) => ({
        ...prev,
        photos: [...prev.photos, results.info.secure_url],
      }));
    }
  }}
>
  {({ open }) => (
    <button
      type="button"
      onClick={() => open()}
      className="bg-blue-600 text-white px-3 py-2 rounded"
    >
      رفع صور من Cloudinary
    </button>
  )}
</CldUploadWidget>


          <div className="flex flex-wrap gap-2 mt-3">
            {form.photos.map((url, i) => (
              <div key={i} className="relative">
                <img
                  src={url}
                  alt={`صورة ${i + 1}`}
                  className="w-24 h-24 object-cover rounded border"
                />
                <button
                  type="button"
                  onClick={() => removePhoto(url)}
                  className="absolute top-0 right-0 bg-red-600 text-white text-xs rounded-full w-5 h-5"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* 🔘 زر الإرسال */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2 rounded text-white ${
            loading ? "bg-gray-500" : "bg-blue-700 hover:bg-blue-800"
          }`}
        >
          {loading ? "جاري الإرسال..." : "حفظ المشروع"}
        </button>
      </form>
    </div>
  );
}