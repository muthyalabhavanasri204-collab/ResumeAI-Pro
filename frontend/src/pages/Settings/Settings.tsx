import { useEffect, useState } from "react";
import {
  Settings as SettingsIcon,
  Palette,
  CheckCircle2,
  FileText,
  Sparkles,
  RotateCcw,
  Bell,
  UserRound,
  Save,
  Monitor,
  Moon,
  Sun,
  ShieldCheck,
} from "lucide-react";

import { useResume } from "../../context/ResumeContext";

const templates = [
  {
    id: "ModernBlue",
    name: "ATS Professional",
    description: "Clean and professional layout for most job applications.",
    color: "bg-blue-600",
  },
  {
    id: "Developer",
    name: "Developer",
    description: "Designed for software and technical professionals.",
    color: "bg-emerald-600",
  },
  {
    id: "CreativeSidebar",
    name: "Creative Sidebar",
    description: "A modern layout with a creative sidebar.",
    color: "bg-purple-600",
  },
  {
    id: "Executive",
    name: "Executive",
    description: "A professional layout for leadership roles.",
    color: "bg-slate-700",
  },
  {
    id: "MinimalWhite",
    name: "Minimal White",
    description: "A simple and elegant resume layout.",
    color: "bg-gray-400",
  },
  {
    id: "Student",
    name: "Student",
    description: "Suitable for students and fresh graduates.",
    color: "bg-orange-500",
  },
];

interface Preferences {
  appearance: "light" | "dark" | "system";
  aiSuggestions: boolean;
  atsReminders: boolean;
  emailNotifications: boolean;
  applicationNotifications: boolean;
}

const defaultPreferences: Preferences = {
  appearance: "light",
  aiSuggestions: true,
  atsReminders: true,
  emailNotifications: true,
  applicationNotifications: true,
};

const SETTINGS_KEY = "resumeai_settings";

const Settings = () => {
  const { resume, changeTemplate } = useResume();

  const [preferences, setPreferences] = useState<Preferences>(() => {
    try {
      const saved = localStorage.getItem(SETTINGS_KEY);

      if (saved) {
        return {
          ...defaultPreferences,
          ...JSON.parse(saved),
        };
      }
    } catch (error) {
      console.error("Unable to load settings:", error);
    }

    return defaultPreferences;
  });

  const [savedMessage, setSavedMessage] = useState("");

  // Apply the selected theme to the complete application.
  useEffect(() => {
    const applyTheme = () => {
      const isDark =
        preferences.appearance === "dark" ||
        (preferences.appearance === "system" &&
          window.matchMedia("(prefers-color-scheme: dark)").matches);

      document.documentElement.classList.toggle("dark", isDark);
    };

    applyTheme();

    // Follow system theme changes automatically.
    if (preferences.appearance === "system") {
      const mediaQuery = window.matchMedia(
        "(prefers-color-scheme: dark)"
      );

      const handleSystemThemeChange = () => {
        applyTheme();
      };

      mediaQuery.addEventListener("change", handleSystemThemeChange);

      return () => {
        mediaQuery.removeEventListener("change", handleSystemThemeChange);
      };
    }
  }, [preferences.appearance]);

  // Update preferences.
  const updatePreference = <K extends keyof Preferences>(
    key: K,
    value: Preferences[K]
  ) => {
    setPreferences((previous) => {
      const updated = {
        ...previous,
        [key]: value,
      };

      // Save immediately so the selected theme survives refresh.
      if (key === "appearance") {
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(updated));
      }

      return updated;
    });

    setSavedMessage("");
  };

  // Save all settings.
  const handleSaveSettings = () => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(preferences));

    setSavedMessage("Your settings have been saved successfully.");

    setTimeout(() => {
      setSavedMessage("");
    }, 3000);
  };

  // Reset settings.
  const handleResetSettings = () => {
    const confirmed = window.confirm(
      "Are you sure you want to reset all settings to default?"
    );

    if (!confirmed) return;

    setPreferences(defaultPreferences);

    localStorage.setItem(
      SETTINGS_KEY,
      JSON.stringify(defaultPreferences)
    );

    setSavedMessage("Settings have been reset successfully.");

    setTimeout(() => {
      setSavedMessage("");
    }, 3000);
  };

  // Preference toggle component.
  const Toggle = ({
    label,
    description,
    checked,
    onChange,
  }: {
    label: string;
    description: string;
    checked: boolean;
    onChange: (value: boolean) => void;
  }) => (
    <div className="flex items-center justify-between gap-4 py-4 border-b border-slate-200">
      <div>
        <h4 className="font-semibold text-slate-800 text-sm">
          {label}
        </h4>

        <p className="text-xs text-slate-500 mt-1">
          {description}
        </p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative w-12 h-6 rounded-full transition-colors flex-shrink-0 ${
          checked ? "bg-indigo-600" : "bg-slate-300"
        }`}
      >
        <span
          className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
            checked ? "translate-x-7" : "translate-x-1"
          }`}
        />
      </button>
    </div>
  );

  const storedUser = (() => {
    try {
      return JSON.parse(
        localStorage.getItem("user") ||
          sessionStorage.getItem("user") ||
          "{}"
      );
    } catch {
      return {};
    }
  })();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gray-900 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">

        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-3 bg-indigo-100 dark:bg-indigo-900/40 rounded-xl">
              <SettingsIcon className="text-indigo-600 dark:text-indigo-400" size={25} />
            </div>

            <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">
              Settings
            </h1>
          </div>

          <p className="text-slate-500 dark:text-gray-400 text-sm">
            Customize your ResumeAI Pro experience and preferences.
          </p>
        </div>

        {/* Resume Preferences */}
        <section className="bg-white dark:bg-gray-800 rounded-2xl border border-slate-200 dark:border-gray-700 p-6 mb-6">
          <div className="flex items-center gap-3 mb-5">
            <FileText className="text-indigo-600" size={22} />

            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Resume Preferences
              </h2>

              <p className="text-xs text-slate-500 dark:text-gray-400">
                Select your default resume template.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {templates.map((template) => {
              const selected =
                resume.selectedTemplate === template.id;

              return (
                <button
                  type="button"
                  key={template.id}
                  onClick={() => changeTemplate(template.id)}
                  className={`text-left p-4 rounded-xl border-2 transition-all ${
                    selected
                      ? "border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20"
                      : "border-slate-200 dark:border-gray-700 hover:border-indigo-300"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-lg ${template.color}`}
                      />

                      <h3 className="font-semibold text-sm text-slate-800 dark:text-white">
                        {template.name}
                      </h3>
                    </div>

                    {selected && (
                      <CheckCircle2
                        size={20}
                        className="text-indigo-600"
                      />
                    )}
                  </div>

                  <p className="text-xs text-slate-500 dark:text-gray-400">
                    {template.description}
                  </p>

                  {selected && (
                    <span className="inline-block mt-3 text-xs font-bold text-indigo-600 dark:text-indigo-400">
                      Currently Selected
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Appearance Settings */}
        <section className="bg-white dark:bg-gray-800 rounded-2xl border border-slate-200 dark:border-gray-700 p-6 mb-6">
          <div className="flex items-center gap-3 mb-5">
            <Palette className="text-purple-600" size={22} />

            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Appearance
              </h2>

              <p className="text-xs text-slate-500 dark:text-gray-400">
                Choose how ResumeAI Pro looks.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                id: "light",
                name: "Light Mode",
                description: "Bright appearance",
                icon: Sun,
              },
              {
                id: "dark",
                name: "Dark Mode",
                description: "Easy on your eyes",
                icon: Moon,
              },
              {
                id: "system",
                name: "System",
                description: "Follow device settings",
                icon: Monitor,
              },
            ].map((theme) => {
              const Icon = theme.icon;

              const selected =
                preferences.appearance === theme.id;

              return (
                <button
                  type="button"
                  key={theme.id}
                  onClick={() =>
                    updatePreference(
                      "appearance",
                      theme.id as Preferences["appearance"]
                    )
                  }
                  className={`p-5 rounded-xl border-2 text-center transition-all ${
                    selected
                      ? "border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20"
                      : "border-slate-200 dark:border-gray-700 hover:border-indigo-300"
                  }`}
                >
                  <Icon
                    size={27}
                    className={`mx-auto mb-3 ${
                      selected
                        ? "text-indigo-600"
                        : "text-slate-500 dark:text-gray-400"
                    }`}
                  />

                  <h3 className="font-semibold text-sm text-slate-800 dark:text-white">
                    {theme.name}
                  </h3>

                  <p className="text-xs text-slate-500 dark:text-gray-400 mt-1">
                    {theme.description}
                  </p>

                  {selected && (
                    <CheckCircle2
                      size={18}
                      className="text-indigo-600 mx-auto mt-3"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-slate-500 dark:text-gray-400 mt-4">
            Your selected appearance is applied automatically across the application.
          </p>
        </section>

        {/* AI and ATS Preferences */}
        <section className="bg-white dark:bg-gray-800 rounded-2xl border border-slate-200 dark:border-gray-700 p-6 mb-6">
          <div className="flex items-center gap-3 mb-3">
            <Sparkles className="text-purple-600" size={22} />

            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                AI & ATS Preferences
              </h2>

              <p className="text-xs text-slate-500 dark:text-gray-400">
                Manage your AI assistant preferences.
              </p>
            </div>
          </div>

          <Toggle
            label="AI Suggestions"
            description="Enable AI suggestions for improving resume content."
            checked={preferences.aiSuggestions}
            onChange={(value) =>
              updatePreference("aiSuggestions", value)
            }
          />

          <Toggle
            label="ATS Reminders"
            description="Enable reminders to review your resume ATS score."
            checked={preferences.atsReminders}
            onChange={(value) =>
              updatePreference("atsReminders", value)
            }
          />
        </section>

        {/* Notification Preferences */}
        <section className="bg-white dark:bg-gray-800 rounded-2xl border border-slate-200 dark:border-gray-700 p-6 mb-6">
          <div className="flex items-center gap-3 mb-3">
            <Bell className="text-orange-500" size={22} />

            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Notifications
              </h2>

              <p className="text-xs text-slate-500 dark:text-gray-400">
                Manage your notification preferences.
              </p>
            </div>
          </div>

          <Toggle
            label="Email Notifications"
            description="Enable email notification preferences."
            checked={preferences.emailNotifications}
            onChange={(value) =>
              updatePreference("emailNotifications", value)
            }
          />

          <Toggle
            label="Application Notifications"
            description="Enable application-related notification preferences."
            checked={preferences.applicationNotifications}
            onChange={(value) =>
              updatePreference("applicationNotifications", value)
            }
          />
        </section>

        {/* Account Information */}
        <section className="bg-white dark:bg-gray-800 rounded-2xl border border-slate-200 dark:border-gray-700 p-6 mb-6">
          <div className="flex items-center gap-3 mb-5">
            <UserRound className="text-indigo-600" size={22} />

            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Account Information
              </h2>

              <p className="text-xs text-slate-500 dark:text-gray-400">
                Your account details.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-xs text-slate-500 dark:text-gray-400 mb-1">
                Name
              </p>

              <p className="text-sm font-semibold text-slate-800 dark:text-white">
                {storedUser.full_name ||
                  storedUser.name ||
                  "Not available"}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500 dark:text-gray-400 mb-1">
                Email
              </p>

              <p className="text-sm font-semibold text-slate-800 dark:text-white">
                {storedUser.email || "Not available"}
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400">
              <ShieldCheck size={17} />
              Your account information is protected.
            </div>
          </div>
        </section>

        {/* Save and Reset */}
        <section className="bg-white dark:bg-gray-800 rounded-2xl border border-slate-200 dark:border-gray-700 p-6">
          {savedMessage && (
            <div className="flex items-center gap-2 p-3 mb-5 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 text-sm">
              <CheckCircle2 size={18} />
              {savedMessage}
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={handleSaveSettings}
              className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition-colors"
            >
              <Save size={18} />
              Save Settings
            </button>

            <button
              type="button"
              onClick={handleResetSettings}
              className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-slate-300 dark:border-gray-600 text-slate-700 dark:text-gray-300 hover:bg-slate-100 dark:hover:bg-gray-700 font-semibold text-sm transition-colors"
            >
              <RotateCcw size={18} />
              Reset Settings
            </button>
          </div>
        </section>

        <div className="text-center mt-8 pb-5">
          <p className="text-xs text-slate-400 dark:text-gray-500">
            ResumeAI Pro · Settings & Preferences
          </p>
        </div>

      </div>
    </div>
  );
};

export default Settings;