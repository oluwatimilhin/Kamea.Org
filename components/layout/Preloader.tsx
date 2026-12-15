"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    let exitTimer: ReturnType<typeof setTimeout>;
    const enteredTimer = setTimeout(() => {
      setExiting(true);
      exitTimer = setTimeout(() => setVisible(false), 500);
    }, 1500);

    return () => {
      clearTimeout(enteredTimer);
      clearTimeout(exitTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    if (!visible) document.body.style.overflow = "";
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className={`preloader ${exiting ? "preloader-exiting" : ""}`}
      role="status"
      aria-label="Loading Kamea"
    >
      <div className="preloader-mark">
        <Image
          src="/kamea.logo.png"
          alt=""
          width={628}
          height={419}
          priority
          className="preloader-logo"
          aria-hidden
        />
      </div>
    </div>
  );
}
