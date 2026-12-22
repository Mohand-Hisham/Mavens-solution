import { type InputHTMLAttributes, useId } from "react";

type Shared = {
  label: string;
  name: string;
  value: string;
  error?: string;
  optional?: boolean;
  className?: string;
  onValue: (value: string) => void;
};

type FieldProps = Shared &
  Pick<InputHTMLAttributes<HTMLInputElement>, "type" | "autoComplete" | "placeholder"> & {
    multiline?: boolean;
  };

const Shell = ({
  id,
  label,
  error,
  optional,
  className,
  children,
}: Pick<Shared, "label" | "error" | "optional" | "className"> & {
  id: string;
  children: React.ReactNode;
}) => (
  <div className={className}>
    <label htmlFor={id} className="mb-1.5 block font-semibold">
      {label} {optional && <span className="font-normal text-navy/75">(optional)</span>}
    </label>
    {children}
    {error && (
      <p id={`${id}-error`} className="mt-1.5 text-[0.9375rem] font-medium text-alert">
        {error}
      </p>
    )}
  </div>
);

const describe = (id: string, error?: string) => ({
  "aria-invalid": !!error,
  "aria-describedby": error ? `${id}-error` : undefined,
});

export function Field({ label, error, optional, className, multiline, onValue, ...input }: FieldProps) {
  const id = useId();
  const shared = { id, className: "field", required: !optional, ...describe(id, error) };
  return (
    <Shell {...{ id, label, error, optional, className }}>
      {multiline ? (
        <textarea rows={4} {...shared} name={input.name} value={input.value} onChange={(e) => onValue(e.target.value)} />
      ) : (
        <input {...shared} {...input} onChange={(e) => onValue(e.target.value)} />
      )}
    </Shell>
  );
}

export function SelectField({
  label,
  error,
  optional,
  className,
  options,
  onValue,
  ...select
}: Shared & { options: string[] }) {
  const id = useId();
  return (
    <Shell {...{ id, label, error, optional, className }}>
      <select id={id} className="field" {...describe(id, error)} {...select} onChange={(e) => onValue(e.target.value)}>
        <option value="">Choose one</option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </Shell>
  );
}
