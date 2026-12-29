"use client";

import { useEffect } from "react";
import home from "./home.js";
import play from "./play.js";
import proto from "./proto.js";

// The page text is rendered on the server. This only adds behavior on top.
export default function Scripts({ page }: { page: "home" | "prototype" }) {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".dm");
    if (!root || root.dataset.on) return;
    root.dataset.on = "1";
    if (page === "prototype") proto();
    else {
      home();
      play();
    }
  }, [page]);
  return null;
}
