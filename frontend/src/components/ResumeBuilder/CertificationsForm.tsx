
import { useResume } from "../../context/ResumeContext";
import type { Certification } from "../../types/resume";

const CertificationsForm = () => {
  const { resume, setResume } = useResume();

  const addCertification = () => {
    const newCertification: Certification = {
      title: "",
      issuer: "",
      year: "",
    };

    setResume((prev) => ({
      ...prev,
      certifications: [...prev.certifications, newCertification],
    }));
  };

  const updateCertification = (
    index: number,
    field: keyof Certification,
    value: string
  ) => {
    setResume((prev) => ({
      ...prev,
      certifications: prev.certifications.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      ),
    }));
  };

  const removeCertification = (index: number) => {
    setResume((prev) => ({
      ...prev,
      certifications: prev.certifications.filter((_, i) => i !== index),
    }));
  };

  return (
    <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="mb-5 text-2xl font-bold text-slate-800">
        Certifications
      </h2>

      {resume.certifications.map((item, index) => (
        <div key={index} className="mb-5 rounded-xl border border-slate-200 p-5">
          <div className="grid gap-4 md:grid-cols-2">
            {(
              [
                ["title", "Certification Name"],
                ["issuer", "Issuing Organization"],
                ["year", "Year"],
              ] as [keyof Certification, string][]
            ).map(([field, label]) => (
              <div key={field}>
                <label className="mb-1 block text-sm font-semibold text-slate-700">
                  {label}
                </label>
                <input
                  value={item[field]}
                  onChange={(e) =>
                    updateCertification(index, field, e.target.value)
                  }
                  placeholder={label}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => removeCertification(index)}
            className="mt-4 rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-100"
          >
            Remove Certification
          </button>
        </div>
      ))}

      <button
        type="button"
        onClick={addCertification}
        className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
      >
        + Add Certification
      </button>
    </section>
  );
};

export default CertificationsForm;
