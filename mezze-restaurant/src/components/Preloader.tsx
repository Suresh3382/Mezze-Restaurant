
"use client";
import { useEffect, useState } from "react";
export const Preloader = () => {
  const [loading, setLoading] = useState(true);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const finishLoading = () => setLoading(false);
    const fallback = window.setTimeout(finishLoading, 1600);

    if (document.readyState === "complete") {
      finishLoading();
    } else {
      window.addEventListener("load", finishLoading, { once: true });
    }

    return () => {
      window.clearTimeout(fallback);
      window.removeEventListener("load", finishLoading);
    };
  }, []);

  useEffect(() => {
    if (!loading) {
      const timer = setTimeout(() => setVisible(false), 700);
      return () => clearTimeout(timer);
    }
  }, [loading]);

  if (!visible) return null;

  return (
    <div
      className={`preloader ${loading ? "" : "preloader-hidden"}`}
      aria-hidden="true"
    >
      <div className="preloader-content">
        <span className="preloader-brand">MEZZE</span>

        <span className="preloader-subtitle">
          A moment of Mediterranean...
        </span>

        <div className="preloader-track">
          <div className="preloader-progress" />
        </div>

        <span className="preloader-caption">
          PREPARING YOUR EXPERIENCE
        </span>
      </div>
    </div>
  );
};
