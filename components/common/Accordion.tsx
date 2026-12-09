"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FAQ } from "@/types";
import { cn } from "@/lib/utils";

export default function Accordion({ question, answer }: FAQ) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-slate-200">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-6 py-5 text-left font-bold text-slate-900"
      >
        <span>{question}</span>
        <ChevronDown className={cn("shrink-0 transition-transform", open && "rotate-180 text-blue-600")} size={20} />
      </button>
      {open && <p className="pb-5 pr-10 leading-7 text-slate-600">{answer}</p>}
    </div>
  );
}
