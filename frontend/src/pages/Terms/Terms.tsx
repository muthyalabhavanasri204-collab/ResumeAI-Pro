
import { Link } from "react-router-dom";
import { FileText, ArrowLeft } from "lucide-react";

const Terms = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-12">
      <div className="mx-auto max-w-4xl rounded-3xl bg-white p-8 shadow-sm sm:p-12">

        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
          <FileText size={28} />
        </div>

        <h1 className="text-3xl font-extrabold text-slate-900">
          Terms and Conditions
        </h1>

        <p className="mt-3 text-sm text-slate-500">
          Last updated: December 17, 2026
        </p>

        <div className="mt-8 space-y-7 text-slate-600">

          <section>
            <h2 className="mb-2 text-lg font-bold text-slate-900">
              1. Introduction
            </h2>
            <p>
              Welcome to ResumeAI Pro. By accessing or using our platform,
              you agree to follow these Terms and Conditions.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-bold text-slate-900">
              2. Platform Services
            </h2>
            <p>
              ResumeAI Pro provides tools to create resumes, analyze ATS
              compatibility, receive resume improvement suggestions, and
              explore professional resume templates.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-bold text-slate-900">
              3. User Responsibilities
            </h2>
            <p>
              You are responsible for providing accurate information in
              your resume and keeping your account details secure.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-bold text-slate-900">
              4. AI-Generated Suggestions
            </h2>
            <p>
              AI-generated scores and suggestions are intended to help
              improve your resume. They do not guarantee job interviews,
              employment, or selection by an employer.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-bold text-slate-900">
              5. Data and Privacy
            </h2>
            <p>
              Your personal information should be handled according to
              our Privacy Policy. Do not upload information you are not
              authorized to share.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-bold text-slate-900">
              6. Changes to These Terms
            </h2>
            <p>
              We may update these terms as the platform develops.
              Continued use of the platform means you accept the updated
              terms.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-bold text-slate-900">
              7. Contact
            </h2>
            <p>
              For questions about these terms, contact the ResumeAI Pro
              support team.
            </p>
          </section>

        </div>

        <Link
          to="/register"
          className="mt-10 inline-flex items-center gap-2 font-semibold text-blue-600 hover:text-blue-800"
        >
          <ArrowLeft size={18} />
          Back to Register
        </Link>
      </div>
    </div>
  );
};

export default Terms;
