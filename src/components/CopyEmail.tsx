"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { Copy } from "./Icons";

export function CopyEmail() {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(site.person.email);
      setStatus(site.ui.copied);
      window.setTimeout(() => setStatus(""), 2200);
    } catch {
      setStatus("");
    }
  }
  return (
    <>
      <button className="box" type="button" aria-label={site.ui.copyEmail} onClick={copy}>
        <Copy />
      </button>
      <span className="copied" aria-live="polite">
        {status}
      </span>
    </>
  );
}
