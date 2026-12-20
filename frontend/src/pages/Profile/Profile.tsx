
import { useRef, useState } from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  BriefcaseBusiness,
  CodeXml,
  Globe,
  Camera,
  Pencil,
  Save,
  X,
  GraduationCap,
  Briefcase,
  Code,
  CheckCircle,
  Trash2,
  Sparkles,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";

import { useResume } from "../../context/ResumeContext";

const Profile = () => {
  const { resume, setResume } = useResume();

  const [isEditing, setIsEditing] = useState(false);
  const [savedMessage, setSavedMessage] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const personalInfo = resume.personalInfo;

  const [originalInfo, setOriginalInfo] = useState({
    ...personalInfo,
  });

  const updateField = (
    name: keyof typeof personalInfo,
    value: string
  ) => {
    setResume((previous) => ({
      ...previous,
      personalInfo: {
        ...previous.personalInfo,
        [name]: value,
      },
    }));
  };

  const handleEdit = () => {
    setOriginalInfo({ ...personalInfo });
    setSavedMessage("");
    setIsEditing(true);
  };

  const handleSave = () => {
    setOriginalInfo({ ...personalInfo });
    setIsEditing(false);
    setSavedMessage("Profile updated successfully!");

    window.setTimeout(() => {
      setSavedMessage("");
    }, 3000);
  };

  const handleCancel = () => {
    setResume((previous) => ({
      ...previous,
      personalInfo: originalInfo,
    }));

    setIsEditing(false);
  };

  const handlePhotoUpload = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size should be less than 5 MB.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      updateField("profileImage", reader.result as string);
    };

    reader.readAsDataURL(file);
    event.target.value = "";
  };

  const removePhoto = () => {
    updateField("profileImage", "");
  };

  const completionFields = [
    personalInfo.fullName,
    personalInfo.email,
    personalInfo.phone,
    personalInfo.location,
    personalInfo.linkedin,
    personalInfo.github,
    personalInfo.summary,
  ];

  const completedFields = completionFields.filter(
    (field) => field?.trim()
  ).length;

  const completion = Math.round(
    (completedFields / completionFields.length) * 100
  );

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500";

  const labelClass =
    "mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300";

  const cardClass =
    "rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-700 dark:bg-slate-900";

  const sectionHeading =
    "text-xl font-bold text-slate-900 dark:text-white";

  const mutedText =
    "text-sm text-slate-500 dark:text-slate-400";

  const renderField = (
    label: string,
    name: keyof typeof personalInfo,
    icon: React.ReactNode,
    placeholder: string,
    type = "text"
  ) => (
    <div>
      <label className={labelClass}>{label}</label>

      <div className="relative">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
          {icon}
        </span>

        {isEditing ? (
          <input
            type={type}
            value={personalInfo[name] || ""}
            onChange={(e) => updateField(name, e.target.value)}
            placeholder={placeholder}
            className={`${inputClass} pl-11`}
          />
        ) : (
          <div className="min-h-[46px] break-all rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 pl-11 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
            {personalInfo[name] || "Not added yet"}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 transition-colors dark:bg-slate-950 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-blue-700 dark:bg-blue-500/10 dark:text-blue-400">
              <Sparkles size={14} />
              Personal Workspace
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              My Profile
            </h1>

            <p className="mt-2 text-slate-500 dark:text-slate-400">
              Manage your personal information and professional identity.
            </p>
          </div>

          {!isEditing ? (
            <button
              onClick={handleEdit}
              className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700"
            >
              <Pencil size={18} />
              Edit Profile
            </button>
          ) : (
            <div className="flex gap-3">
              <button
                onClick={handleCancel}
                className="flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <X size={18} />
                Cancel
              </button>

              <button
                onClick={handleSave}
                className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-bold text-white transition hover:bg-blue-700"
              >
                <Save size={18} />
                Save Changes
              </button>
            </div>
          )}
        </div>

        {/* Success Message */}
        {savedMessage && (
          <div className="mb-6 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-400">
            <CheckCircle size={20} />
            {savedMessage}
          </div>
        )}

        {/* Single Colour Profile Card */}
        <div className="relative mb-8 overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-indigo-50 p-7 shadow-sm dark:border-slate-700 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 sm:p-9">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">

            {/* Profile Photo */}
            <div className="relative h-28 w-28 shrink-0">
              <div className="h-full w-full overflow-hidden rounded-full border-4 border-white bg-blue-100 shadow-md dark:border-slate-700 dark:bg-slate-800">
                {personalInfo.profileImage ? (
                  <img
                    src={personalInfo.profileImage}
                    alt="Profile"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-blue-600 dark:text-blue-400">
                    <User size={48} />
                  </div>
                )}
              </div>

              {isEditing && (
                <>
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute bottom-0 right-0 rounded-full bg-blue-600 p-3 text-white shadow-lg transition hover:bg-blue-700"
                    title="Upload photo"
                  >
                    <Camera size={17} />
                  </button>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </>
              )}
            </div>

            {/* Profile Details */}
            <div className="min-w-0 flex-1">
              <span className="mb-2 inline-flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700 dark:bg-blue-500/10 dark:text-blue-400">
                <CheckCircle size={13} />
                Professional Profile
              </span>

              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                {personalInfo.fullName || "Your Name"}
              </h2>

              <p className="mt-2 flex items-center gap-2 break-all text-sm text-slate-600 dark:text-slate-400">
                <Mail size={16} className="shrink-0" />
                {personalInfo.email || "Add your email address"}
              </p>

              <p className="mt-2 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                <MapPin size={16} className="shrink-0" />
                {personalInfo.location || "Add your location"}
              </p>

              {isEditing && personalInfo.profileImage && (
                <button
                  onClick={removePhoto}
                  className="mt-3 flex items-center gap-2 text-sm font-semibold text-red-500 hover:text-red-700"
                >
                  <Trash2 size={15} />
                  Remove profile photo
                </button>
              )}
            </div>

            {/* Profile Completion */}
            <div className="flex items-center gap-4 rounded-2xl border border-blue-100 bg-white p-5 dark:border-slate-700 dark:bg-slate-800 sm:min-w-[175px] sm:flex-col sm:gap-2">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border-[5px] border-blue-100 dark:border-slate-700">
                <span className="text-lg font-extrabold text-blue-600 dark:text-blue-400">
                  {completion}%
                </span>
              </div>

              <div className="sm:text-center">
                <p className="font-bold text-slate-800 dark:text-white">
                  Profile Complete
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Keep your details updated
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid gap-5 sm:grid-cols-3">
          {[
            {
              label: "Education Entries",
              value: resume.education?.length || 0,
              icon: GraduationCap,
              color: "bg-purple-100 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400",
            },
            {
              label: "Work Experiences",
              value: resume.experience?.length || 0,
              icon: Briefcase,
              color: "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
            },
            {
              label: "Skills Added",
              value: resume.skills?.length || 0,
              icon: Code,
              color: "bg-orange-100 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.label} className={cardClass}>
                <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${item.color}`}>
                  <Icon size={24} />
                </div>

                <p className="text-3xl font-extrabold text-slate-900 dark:text-white">
                  {item.value}
                </p>

                <p className={mutedText}>{item.label}</p>
              </div>
            );
          })}
        </div>

        {/* Personal Information */}
        <section className={`${cardClass} mb-8`}>
          <div className="mb-7 flex items-center gap-3">
            <div className="rounded-xl bg-blue-100 p-3 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
              <User size={22} />
            </div>

            <div>
              <h2 className={sectionHeading}>
                Personal Information
              </h2>
              <p className={mutedText}>
                Your basic contact information.
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {renderField(
              "Full Name",
              "fullName",
              <User size={18} />,
              "Enter your full name"
            )}

            {renderField(
              "Email Address",
              "email",
              <Mail size={18} />,
              "Enter your email",
              "email"
            )}

            {renderField(
              "Phone Number",
              "phone",
              <Phone size={18} />,
              "Enter your phone number"
            )}

            {renderField(
              "Location",
              "location",
              <MapPin size={18} />,
              "Enter your location"
            )}
          </div>
        </section>

        {/* Professional Information */}
        <section className={`${cardClass} mb-8`}>
          <div className="mb-7 flex items-center gap-3">
            <div className="rounded-xl bg-emerald-100 p-3 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
              <Globe size={22} />
            </div>

            <div>
              <h2 className={sectionHeading}>
                Professional Information
              </h2>
              <p className={mutedText}>
                Connect your professional profiles.
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {renderField(
              "LinkedIn Profile",
              "linkedin",
              <BriefcaseBusiness size={18} />,
              "LinkedIn URL"
            )}

            {renderField(
              "GitHub Profile",
              "github",
              <CodeXml size={18} />,
              "GitHub URL"
            )}

            {renderField(
              "Portfolio Website",
              "portfolio",
              <Globe size={18} />,
              "Portfolio URL"
            )}
          </div>

          {!isEditing && (
            <div className="mt-6 flex flex-wrap gap-3">
              {personalInfo.linkedin && (
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-100 dark:bg-blue-500/10 dark:text-blue-400"
                >
                  LinkedIn <ExternalLink size={14} />
                </a>
              )}

              {personalInfo.github && (
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                >
                  GitHub <ExternalLink size={14} />
                </a>
              )}

              {personalInfo.portfolio && (
                <a
                  href={personalInfo.portfolio}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-400"
                >
                  Portfolio <ExternalLink size={14} />
                </a>
              )}
            </div>
          )}
        </section>

        {/* Professional Summary */}
        <section className={cardClass}>
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-orange-100 p-3 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400">
              <ShieldCheck size={22} />
            </div>

            <div>
              <h2 className={sectionHeading}>
                Professional Summary
              </h2>
              <p className={mutedText}>
                Introduce yourself professionally.
              </p>
            </div>
          </div>

          {isEditing ? (
            <textarea
              value={personalInfo.summary || ""}
              onChange={(e) =>
                updateField("summary", e.target.value)
              }
              rows={6}
              placeholder="Write a short professional summary..."
              className={`${inputClass} resize-y`}
            />
          ) : (
            <p className="whitespace-pre-wrap rounded-xl bg-slate-50 p-5 text-sm leading-7 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {personalInfo.summary ||
                "No professional summary added yet."}
            </p>
          )}
        </section>

        <p className="mt-6 text-center text-xs text-slate-400 dark:text-slate-500">
          Your profile information helps build a stronger professional resume.
        </p>

      </div>
    </div>
  );
};

export default Profile;
