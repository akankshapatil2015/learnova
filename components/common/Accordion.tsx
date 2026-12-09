"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FAQ } from "@/types";
import { cn } from "@/lib/utils";

/** Disclosure following the WAI-ARIA accordion pattern: heading > button controlling a labelled region. */
export default function Accordion({ question, answer }: FAQ) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const buttonId = `${id}-button`;
  const panelId = `${id}-panel`;

  return (
    <div className="border-b border-slate-200 last:border-b-0">
      <h3>
        <button
          id={buttonId}
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls={panelId}
          className="flex w-full items-center justify-between gap-6 py-5 text-left font-bold text-slate-900 hover:text-brand-600"
        >
          <span>{question}</span>
          <ChevronDown
            aria-hidden
            size={20}
            className={cn("shrink-0 transition-transform", open && "rotate-180 text-brand-600")}
          />
        </button>
      </h3>
      <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!open}>
        <p className="pb-5 pr-10 leading-7 text-slate-600">{answer}</p>
      </div>
    </div>
  );
}
