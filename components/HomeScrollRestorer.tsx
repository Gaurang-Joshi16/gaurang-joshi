"use client";

import { useEffect } from "react";

export default function HomeScrollRestorer() {
  useEffect(() => {
    const savedPosition = sessionStorage.getItem("scrollPosition");

    if (savedPosition) {
      setTimeout(() => {
        window.scrollTo({
          top: parseInt(savedPosition),
          behavior: "auto",
        });
      }, 50);

      sessionStorage.removeItem("scrollPosition");
    }
  }, []);

  return null;
}
