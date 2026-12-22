import React from "react";

export default function ArchitectureDiagram({
  columns,
  label,
}: {
  columns: string[][];
  label: string;
}) {
  return (
    <div
      role="img"
      aria-label={`${label} : ${columns.map((column) => column.join(", ")).join(" → ")}`}
      className="flex h-full w-full items-center justify-center gap-2 sm:gap-3"
    >
      {columns.map((column, index) => (
        <React.Fragment key={column.join("-")}>
          {index > 0 && (
            <svg
              viewBox="0 0 24 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 shrink-0 text-muted sm:w-6"
            >
              <path d="M1 6h21M17 1l5 5-5 5" />
            </svg>
          )}
          <div className="flex flex-col gap-2">
            {column.map((node) => (
              <span
                key={node}
                className="rounded-md border border-line-strong bg-surface px-1.5 py-1.5 text-center font-mono text-xs leading-snug text-text sm:px-3 sm:py-2"
              >
                {node}
              </span>
            ))}
          </div>
        </React.Fragment>
      ))}
    </div>
  );
}
