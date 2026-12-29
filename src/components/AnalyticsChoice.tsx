"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePrefs } from "./Providers";

export default function AnalyticsChoice({
  children,
}: {
  children: ReactNode;
}) {
  const { tr: t } = usePrefs();
  const [choice, setChoice] = useState("loading");
  const [edit, setEdit] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("bt-stats-v1");
      setChoice(saved === "yes" || saved === "no" ? saved : "");
    } catch {
      setChoice("");
    }
  }, []);

  function save(v: string) {
    try {
      localStorage.setItem("bt-stats-v1", v);
    } catch {
      if (choice === "yes" && v === "no") {
        location.reload();
        return;
      }
    }

    if (choice === "yes" && v === "no") {
      location.reload();
      return;
    }

    setChoice(v);
    setEdit(false);
  }

  return (
    <>
      {choice === "yes" && children}

      {choice !== "loading" && (
        <>
          {(edit || !choice) && (
            <section
              className="consent-banner"
              aria-label={t("Analitika", "Analytics")}
            >
              <h3>
                {t(
                  "Dopusti mjerenje posjeta?",
                  "Allow visit measurement?"
                )}
              </h3>

              <p>
                {t(
                  "Google Analytics i MetricFlow pomažu nam razumjeti koje alate ljudi koriste. Izbor možeš promijeniti u podnožju. Postavke oglasa su odvojene.",
                  "Google Analytics and MetricFlow help us understand which tools people use. Change your choice in the footer. Ad settings are separate."
                )}{" "}
                <a href="/privatnost/">
                  {t("Privatnost", "Privacy")}
                </a>
              </p>

              <div className="consent-actions">
                <button
                  className="secondary"
                  onClick={() => save("no")}
                >
                  {t("Odbij", "Decline")}
                </button>

                <button
                  className="secondary"
                  onClick={() => save("yes")}
                >
                  {t("Dopusti", "Allow")}
                </button>
              </div>
            </section>
          )}

          {choice && (
            <div className="analytics-settings">
              <button
                onClick={() => setEdit(true)}
                className="analytics-settings-btn"
              >
                {t(
                  "Postavke analitike",
                  "Analytics settings"
                )}
              </button>
            </div>
          )}
        </>
      )}
    </>
  );
}