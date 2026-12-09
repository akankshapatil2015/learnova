import type { ReactNode } from "react";

export const fieldControlClass =
  "mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 placeholder:text-slate-500 outline-none transition focus-visible:border-brand-600 focus-visible:ring-2 focus-visible:ring-brand-600/30 aria-invalid:border-red-600 aria-invalid:focus-visible:ring-red-600/30";

type ControlProps = {
  id: string;
  name: string;
  required?: boolean;
  "aria-invalid"?: true;
  "aria-describedby"?: string;
  className: string;
};

/**
 * Label, control and error message wired together for assistive tech:
 * the control gets aria-invalid and points at its error with aria-describedby.
 */
export default function FormField({
  name,
  label,
  required = false,
  error,
  className,
  children,
}: {
  name: string;
  label: string;
  required?: boolean;
  error?: string;
  className?: string;
  children: (props: ControlProps) => ReactNode;
}) {
  const id = `field-${name}`;
  const errorId = `${id}-error`;

  return (
    <div className={className}>
      <label htmlFor={id} className="text-sm font-semibold text-slate-800">
        {label}{" "}
        {required ? <span aria-hidden>*</span> : <span className="font-normal text-slate-600">(optional)</span>}
      </label>
      {children({
        id,
        name,
        required,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": error ? errorId : undefined,
        className: fieldControlClass,
      })}
      {error && (
        <p id={errorId} className="mt-1.5 text-sm font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
