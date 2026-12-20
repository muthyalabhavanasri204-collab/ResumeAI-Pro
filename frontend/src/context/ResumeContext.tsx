
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  type ReactNode,
  type Dispatch,
  type SetStateAction,
} from "react";

import type { ResumeData } from "../types/resume";

interface ResumeContextType {
  resume: ResumeData;
  setResume: Dispatch<SetStateAction<ResumeData>>;
  changeTemplate: (template: string) => void;
  isSaving: boolean;
  loadError: string;
}

const defaultResume: ResumeData = {
  personalInfo: {
    fullName: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    github: "",
    portfolio: "",
    summary: "",
    profileImage: "",
  },
  education: [],
  experience: [],
  projects: [],
  skills: [],
  certifications: [],
  achievements: [],
  languages: [],
  selectedTemplate: "modern-blue",
};

const STORAGE_KEY = "resumeai_resume";
const API_URL = "http://127.0.0.1:8000/resume/";

const getSavedResume = (): ResumeData => {
  try {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (savedData) {
      const parsedData = JSON.parse(savedData);

      return {
        ...defaultResume,
        ...parsedData,
        personalInfo: {
          ...defaultResume.personalInfo,
          ...parsedData.personalInfo,
        },
      };
    }
  } catch (error) {
    console.error("Error loading saved resume:", error);
  }

  return defaultResume;
};

const mergeResume = (data: Partial<ResumeData>): ResumeData => ({
  ...defaultResume,
  ...data,
  personalInfo: {
    ...defaultResume.personalInfo,
    ...data.personalInfo,
  },
});

const ResumeContext = createContext<ResumeContextType | undefined>(
  undefined
);

export const ResumeProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [resume, setResume] = useState<ResumeData>(getSavedResume);
  const [isSaving, setIsSaving] = useState(false);
  const [loadError, setLoadError] = useState("");

  const [authVersion, setAuthVersion] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const latestResume = useRef(resume);
  const requestVersion = useRef(0);

  // Keep the latest resume available to asynchronous operations.
  useEffect(() => {
    latestResume.current = resume;
  }, [resume]);

  // Listen for login and logout events.
  useEffect(() => {
    const handleAuthChange = () => {
      setIsLoaded(false);
      setAuthVersion((previous) => previous + 1);
    };

    window.addEventListener(
      "resumeai-auth-changed",
      handleAuthChange
    );

    return () => {
      window.removeEventListener(
        "resumeai-auth-changed",
        handleAuthChange
      );
    };
  }, []);

  // Load the logged-in user's resume from the backend.
  useEffect(() => {
    let cancelled = false;

    const loadResume = async () => {
      const token =
        localStorage.getItem("access_token") ||
        sessionStorage.getItem("access_token");

      if (!token) {
        setIsLoaded(true);
        return;
      }

      setLoadError("");

      try {
        const response = await fetch(API_URL, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (cancelled) return;

        if (response.status === 404) {
          // No backend resume exists yet.
          // Keep the existing browser resume for now.
          setIsLoaded(true);
          return;
        }

        if (!response.ok) {
          throw new Error("Unable to load your saved resume.");
        }

        const result = await response.json();

        if (cancelled) return;

        const serverResume = mergeResume(result.resume_data);

        setResume(serverResume);

        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(serverResume)
        );
      } catch (error) {
        console.error("Resume loading error:", error);

        if (!cancelled) {
          setLoadError(
            "Could not load your resume from the server. Your browser backup is available."
          );
        }
      } finally {
        if (!cancelled) {
          setIsLoaded(true);
        }
      }
    };

    loadResume();

    return () => {
      cancelled = true;
    };
  }, [authVersion]);

  // Save resume changes to browser storage.
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(resume)
      );
    } catch (error) {
      console.error("Local resume saving error:", error);
    }
  }, [resume]);

  // Automatically synchronize changes with the backend.
  useEffect(() => {
    if (!isLoaded) return;

    const token =
      localStorage.getItem("access_token") ||
      sessionStorage.getItem("access_token");

    if (!token) return;

    if (saveTimer.current) {
      clearTimeout(saveTimer.current);
    }

    const currentVersion = ++requestVersion.current;

    saveTimer.current = setTimeout(async () => {
      setIsSaving(true);

      try {
        const response = await fetch(API_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            resume_data: latestResume.current,
          }),
        });

        if (!response.ok) {
          const errorData = await response.json().catch(() => null);

          throw new Error(
            errorData?.detail || "Unable to save resume."
          );
        }

        if (requestVersion.current === currentVersion) {
          setLoadError("");
        }
      } catch (error) {
        console.error("Resume saving error:", error);

        if (requestVersion.current === currentVersion) {
          setLoadError(
            "Resume could not sync with the server. Your browser backup is saved."
          );
        }
      } finally {
        if (requestVersion.current === currentVersion) {
          setIsSaving(false);
        }
      }
    }, 1000);

    return () => {
      if (saveTimer.current) {
        clearTimeout(saveTimer.current);
      }
    };
  }, [resume, isLoaded, authVersion]);

  const changeTemplate = (template: string) => {
    setResume((previous) => ({
      ...previous,
      selectedTemplate: template,
    }));
  };

  return (
    <ResumeContext.Provider
      value={{
        resume,
        setResume,
        changeTemplate,
        isSaving,
        loadError,
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
};

export const useResume = () => {
  const context = useContext(ResumeContext);

  if (!context) {
    throw new Error(
      "useResume must be used inside ResumeProvider"
    );
  }

  return context;
};
