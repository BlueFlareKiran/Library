import { useState, useRef, useEffect } from "react";

export default function StudentForm({ onSave, editStudent, onCancelEdit }) {
  const [form, setForm] = useState({
    name: "",
    class: "",
    photo: null,
    video: null,
  });
  const [photoPreview, setPhotoPreview] = useState(null);
  const [videoName, setVideoName] = useState("");

  const photoRef = useRef();
  const videoRef = useRef();

  useEffect(() => {
    if (editStudent) {
      setForm({
        name: editStudent.name,
        class: editStudent.class,
        photo: editStudent.photo,
        video: editStudent.video,
      });
      setPhotoPreview(editStudent.photo);
      setVideoName(editStudent.video || "");
    }
  }, [editStudent]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPhotoPreview(url);
    setForm((prev) => ({ ...prev, photo: url }));
  };

  const handleVideo = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setVideoName(file.name);
    setForm((prev) => ({ ...prev, video: file.name }));
  };

  const handleSubmit = () => {
    if (!form.name || !form.class) {
      alert("Name and Class are required.");
      return;
    }
    onSave(form);
    handleCancel();
  };

  const handleCancel = () => {
    setForm({ name: "", class: "", photo: null, video: null });
    setPhotoPreview(null);
    setVideoName("");
    onCancelEdit();
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <h2 className="text-base font-semibold text-gray-800 mb-5">
        {editStudent ? "Edit Student" : "Add Student"}
      </h2>

      <div className="grid grid-cols-2 gap-x-6 gap-y-4">

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-gray-700">Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Full name"
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#1a1a2e]"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-gray-700">Class</label>
          <input
            type="text"
            name="class"
            value={form.class}
            onChange={handleChange}
            placeholder="e.g. 10-A"
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#1a1a2e]"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-gray-700">Photo</label>
          <div className="flex items-center gap-3">
            <button
              onClick={() => photoRef.current.click()}
              className="border border-gray-300 rounded-lg px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
            >
              {photoPreview ? "Change Photo" : "Upload Photo"}
            </button>
            {photoPreview && (
              <img
                src={photoPreview}
                alt="preview"
                className="w-10 h-10 rounded-lg object-cover border border-gray-200"
              />
            )}
            <input
              ref={photoRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handlePhoto}
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-gray-700">Video</label>
          <div className="flex items-center gap-3">
            <button
              onClick={() => videoRef.current.click()}
              className="border border-gray-300 rounded-lg px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
            >
              {videoName ? "Change Video" : "Upload Video"}
            </button>
            {videoName && (
              <span className="text-xs text-gray-500 truncate max-w-[150px]">
                {videoName}
              </span>
            )}
            <input
              ref={videoRef}
              type="file"
              accept="video/*"
              className="hidden"
              onChange={handleVideo}
            />
          </div>
        </div>

      </div>

      <div className="flex gap-3 mt-6">
        <button
          onClick={handleSubmit}
          className="bg-[#1a1a2e] text-white px-6 py-2 rounded-lg text-sm font-semibold hover:bg-[#2a2a4e] transition-colors"
        >
          {editStudent ? "Update" : "Save"}
        </button>
        <button
          onClick={handleCancel}
          className="border border-gray-300 text-gray-600 px-5 py-2 rounded-lg text-sm hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}