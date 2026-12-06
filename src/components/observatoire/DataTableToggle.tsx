"use client";

import { useState } from "react";

interface DataTableToggleProps {
  id: string;
  caption: string;
  headers: string[];
  rows: (string | number)[][];
}

export default function DataTableToggle({
  id,
  caption,
  headers,
  rows,
}: DataTableToggleProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="pt-4 border-t border-[#D8D6CE]">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#0B192C] hover:text-[#0F5C45] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B192C]"
      >
        <span>{open ? "Masquer le tableau de données ↑" : "Afficher le tableau de données ↓"}</span>
      </button>

      {open && (
        <div
          id={id}
          className="mt-4 overflow-x-auto border border-[#D8D6CE] bg-white"
        >
          <table className="w-full text-left text-xs border-collapse">
            <caption className="sr-only">{caption}</caption>
            <thead>
              <tr className="bg-[#F5F4F0] border-b border-[#D8D6CE] text-[#0B192C]">
                {headers.map((h) => (
                  <th
                    key={h}
                    scope="col"
                    className="px-4 py-2.5 font-mono text-[11px] uppercase tracking-wider font-bold whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D8D6CE]/70 text-[#0B192C]">
              {rows.map((row, idx) => (
                <tr key={idx} className="hover:bg-[#F5F4F0]/50">
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`px-4 py-2.5 ${
                        cIdx === 0 ? "font-medium" : "font-mono tabular-nums"
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
