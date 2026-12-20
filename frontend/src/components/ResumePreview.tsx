import { useResume } from "../context/ResumeContext";

import ModernBlue from "../templates/ModernBlue";
import CreativeSidebar from "../templates/CreativeSidebar";
import Executive from "../templates/Executive";
import MinimalWhite from "../templates/MinimalWhite";
import Student from "../templates/Student";
import Developer from "../templates/Developer";

const ResumePreview = () => {
  const { resume } = useResume();

  switch (resume.selectedTemplate) {
    case "creative-sidebar":
      return <CreativeSidebar />;

    case "executive":
      return <Executive />;

    case "minimal-white":
      return <MinimalWhite />;

    case "student":
      return <Student />;

    case "developer":
      return <Developer />;

    case "modern-blue":
    default:
      return <ModernBlue />;
  }
};

export default ResumePreview;