
import { useRef } from "react";
import type { ChangeEvent } from "react";
import { useResume } from "../../context/ResumeContext";
import { Camera, Trash2, UserRound } from "lucide-react";

const PersonalInfoForm = () => {
  const { resume, setResume } = useResume();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const info = resume.personalInfo;

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setResume((prev) => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [name]: value,
      },
    }));
  };

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Please select an image smaller than 2 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        setResume((prev) => ({
          ...prev,
          personalInfo: {
            ...prev.personalInfo,
            profileImage: reader.result as string,
          },
        }));
      }
    };

    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const fields = [
    { name: "fullName", label: "Full Name", placeholder: "Enter your full name" },
    { name: "email", label: "Email", placeholder: "example@gmail.com" },
    { name: "phone", label: "Phone Number", placeholder: "+91 9876543210" },
    { name: "location", label: "Location", placeholder: "Hyderabad, India" },
    { name: "linkedin", label: "LinkedIn URL", placeholder: "https://linkedin.com/in/yourname" },
    { name: "github", label: "GitHub URL", placeholder: "https://github.com/yourname" },
    { name: "portfolio", label: "Portfolio URL", placeholder: "https://yourportfolio.com" },
  ];

  return (
    <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="mb-5 text-2xl font-bold text-slate-800">
        Personal Information
      </h2>

      {/* Profile photo */}
      <div className="mb-6 flex flex-wrap items-center gap-5 rounded-xl bg-slate-50 p-4">
        <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-2 border-indigo-100 bg-indigo-50">
          {info.profileImage ? (
            <img
              src={info.profileImage}
              alt="Profile"
              className="h-full w-full object-cover"
            />
          ) : (
            <UserRound size={35} className="text-indigo-400" />
          )}
        </div>

        <div>
          <h3 className="font-semibold text-slate-800">Profile Photo</h3>
          <p className="mt-1 text-xs text-slate-500">
            Add a professional photo. Maximum 2 MB.
          </p>

          <div className="mt-3 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              <Camera size={15} />
              Upload Photo
            </button>

            {info.profileImage && (
              <button
                type="button"
                onClick={() =>
                  setResume((prev) => ({
                    ...prev,
                    personalInfo: {
                      ...prev.personalInfo,
                      profileImage: "",
                    },
                  }))
                }
                className="flex items-center gap-1 text-sm font-semibold text-red-500 hover:text-red-700"
              >
                <Trash2 size={15} />
                Remove
              </button>
            )}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handlePhotoUpload}
            className="hidden"
          />
        </div>
      </div>

      {/* Personal fields */}
      <div className="grid gap-4 md:grid-cols-2">
        {fields.map((field) => (
          <div key={field.name}>
            <label className="mb-1 block text-sm font-semibold text-slate-700">
              {field.label}
            </label>
            <input
              name={field.name}
              value={info[field.name as keyof typeof info] as string}
              onChange={handleChange}
              placeholder={field.placeholder}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>
        ))}
      </div>

      <div className="mt-4">
        <label className="mb-1 block text-sm font-semibold text-slate-700">
          Professional Summary
        </label>
        <textarea
          name="summary"
          value={info.summary}
          onChange={handleChange}
          rows={5}
          placeholder="Write a short professional summary about yourself..."
          className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        />
      </div>
    </section>
  );
};

export default PersonalInfoForm;
