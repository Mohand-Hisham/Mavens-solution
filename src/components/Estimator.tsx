import { useId, useState } from "react";
import { estimate, formatMoney } from "@/lib/estimate";

export function Estimator({ onUse }: { onUse: (note: string) => void }) {
  const [appointments, setAppointments] = useState(12);
  const [closeRate, setCloseRate] = useState(30);
  const [jobValue, setJobValue] = useState(9000);
  const { jobs, revenue } = estimate({ appointments, closeRate, jobValue });

  const share = () =>
    onUse(
      `I'm looking for about ${appointments} appointments a month. We close around ${closeRate}% and an average job is ${formatMoney(jobValue)}.`,
    );

  return (
    <section id="estimate" className="on-dark bg-navy text-white">
      <div className="page grid gap-12 py-20 lg:grid-cols-2 lg:gap-20 lg:py-28">
        <div>
          <h2 className="title">What would a fuller calendar be worth?</h2>
          <p className="mt-5 max-w-md text-lg text-white/90">
            Move the sliders to match your business. This is arithmetic on your own numbers, not a
            promise.
          </p>
          <div className="mt-10 grid gap-8">
            <Slider label="Extra appointments a month" min={2} max={60} step={1} value={appointments} onChange={setAppointments} />
            <Slider label="Appointments you close" min={5} max={90} step={5} value={closeRate} onChange={setCloseRate} format={(v) => `${v}%`} />
            <Slider label="Average job value" min={500} max={40000} step={500} value={jobValue} onChange={setJobValue} format={formatMoney} />
          </div>
        </div>
        <div className="self-end lg:pb-2" aria-live="polite">
          <p className="text-lg text-white/90">That is about</p>
          <p className="mt-1 text-[clamp(3rem,8vw,5.5rem)] font-bold leading-none tracking-tight text-chimney-bright tabular-nums">
            {formatMoney(revenue)}
          </p>
          <p className="mt-4 text-xl">
            in new work a month, from {jobs} extra {jobs === 1 ? "job" : "jobs"}.
          </p>
          <a href="#contact" onClick={share} className="btn btn-bright mt-8 min-h-14 text-lg">
            Talk about these numbers
          </a>
        </div>
      </div>
    </section>
  );
}

function Slider({
  label,
  value,
  onChange,
  format = String,
  ...range
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  format?: (value: number) => string;
}) {
  const id = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="font-semibold">
          {label}
        </label>
        <output htmlFor={id} className="text-xl font-bold tabular-nums">
          {format(value)}
        </output>
      </div>
      <input
        id={id}
        type="range"
        value={value}
        aria-valuetext={format(value)}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-2 h-11 w-full cursor-pointer accent-chimney-bright"
        {...range}
      />
    </div>
  );
}
