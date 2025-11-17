"use client";
import { useState, useEffect } from "react";
import { CldUploadWidget } from "next-cloudinary";
import { toast, ToastContainer } from "react-toastify";

interface EditProjectModalProps {
  project: any;
  onClose: () => void;
  onSave: (updatedProject: any) => void;
}

export default function EditProjectModal({
  project,
  onClose,
  onSave,
}: EditProjectModalProps) {
  const [selectedProject, setSelectedProject] = useState<any>(project);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    document.body.classList.add("modal-open");
    return () => document.body.classList.remove("modal-open");
  }, []);

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setSelectedProject((prev: any) => ({ ...prev, [name]: value }));
  };

  const handleSave = async (e: any) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch(`/api/projects/${selectedProject.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(selectedProject),
      });

      if (!res.ok) {
        const text = await res.text();
        console.error("PATCH failed:", text);
        throw new Error("فشل التحديث");
      }

      const updated = await res.json();
      toast.success("تم حفظ المشروع بنجاح");
      onSave(updated.project);
      onClose();
    } catch (err) {
      console.error(err);
      toast.error("حدث خطأ أثناء حفظ المشروع");
    } finally {
      setSaving(false);
    }
  };

  const addTag = (tag: string) => {
    const clean = tag.trim();
    if (clean && !selectedProject.tags.includes(clean)) {
      setSelectedProject((prev: any) => ({
        ...prev,
        tags: [...prev.tags, clean],
      }));
    }
  };

  const removeTag = (tag: string) => {
    setSelectedProject((prev: any) => ({
      ...prev,
      tags: prev.tags.filter((t: string) => t !== tag),
    }));
  };

  const removePhoto = (url: string) => {
    setSelectedProject((prev: any) => ({
      ...prev,
      photos: prev.photos.filter((p: string) => p !== url),
    }));
  };

  return (
    <>
      <ToastContainer />
      <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
        <div className="modal-card" onClick={(e) => e.stopPropagation()}>
          <button onClick={onClose} className="modal-close">×</button>
          <h3 style={{ textAlign: "center", margin: "10px 0" }}>تعديل المشروع</h3>

          <form onSubmit={handleSave}>
            <input name="name" value={selectedProject.name} onChange={handleChange} placeholder="اسم المشروع" className="form-control" required />
            <input name="shortDiscription" value={selectedProject.shortDiscription} onChange={handleChange} placeholder="وصف قصير" className="form-control" />
            <textarea name="longDiscription" value={selectedProject.longDiscription} onChange={handleChange} placeholder="الوصف الكامل" className="form-control" rows={3} />
            <input name="githubUrl" value={selectedProject.githubUrl} onChange={handleChange} placeholder="رابط GitHub" className="form-control" />
            <input name="experienceUrl" value={selectedProject.experienceUrl} onChange={handleChange} placeholder="رابط تجربة المشروع" className="form-control" />

            <div style={{ marginTop: 10 }}>
              <label>الكلمات المفتاحية:</label>
              <div className="d-flex gap-2 mt-2 mb-2">
                <input
                  type="text"
                  id="newTagInput"
                  placeholder="أدخل كلمة مفتاحية جديدة"
                  className="form-control"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addTag(e.currentTarget.value);
                      e.currentTarget.value = "";
                    }
                  }}
                />
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    const input = document.getElementById("newTagInput") as HTMLInputElement;
                    if (input?.value.trim()) {
                      addTag(input.value);
                      input.value = "";
                    }
                  }}
                >
                  إضافة
                </button>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap" }}>
                {selectedProject.tags?.map((tag: string, i: number) => (
                  <span key={i} className="tag">
                    {tag}
                    <button
                      type="button"
                      onClick={() => removeTag(tag)}
                      style={{
                        background: "transparent",
                        border: "none",
                        color: "red",
                        cursor: "pointer",
                      }}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div style={{ marginTop: 10 }}>
              <label>صور المشروع:</label>

              <CldUploadWidget
                uploadPreset="unsigned_preset"
                options={{ multiple: true, maxFiles: 10 }}
                onSuccess={(results: any) => {
                  const urls = results.info?.files?.map((f: any) => f.uploadInfo.secure_url) || [];
                  setSelectedProject((prev: any) => ({
                    ...prev,
                    photos: [...prev.photos, ...urls],
                  }));
                }}
              >
                {({ open }) => (
                  <button type="button" onClick={() => open()} className="btn btn-info mt-2">
                    رفع صور جديدة
                  </button>
                )}
              </CldUploadWidget>

              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
                {selectedProject.photos?.map((url: string, i: number) => (
                  <div key={i} style={{ position: "relative" }}>
                    <img src={url} alt={`photo-${i}`} className="modal-thumb" />
                    <button
                      type="button"
                      onClick={() => removePhoto(url)}
                      style={{
                        position: "absolute",
                        top: 2,
                        right: 2,
                        border: "none",
                        background: "#c0392b",
                        color: "#fff",
                        borderRadius: 8,
                        width: 22,
                        height: 22,
                        cursor: "pointer",
                      }}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="modal-actions" style={{ marginTop: 10, display: "flex", gap: 10 }}>
              <button type="button" onClick={onClose} className="btn btn-secondary">
                إلغاء
              </button>

              <button type="submit" disabled={saving} className="btn btn-success">
                {saving ? "جارٍ الحفظ..." : "حفظ التعديلات"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
