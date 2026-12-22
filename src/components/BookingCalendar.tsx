import { Check } from "lucide-react";
import { useState } from "react";
import { bookings } from "@/content";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];

/** The product itself: a contractor's week filling up. Pick a visit to see what was checked. */
export function BookingCalendar() {
  const [selected, setSelected] = useState(bookings[1]);
  const checks = [
    ["Budget", selected.budget],
    ["Timeline", selected.timeline],
    ["In your area", selected.area],
    ["Can approve the work", "Yes"],
  ];

  return (
    <figure className="overflow-hidden rounded-2xl bg-white text-navy">
      <figcaption className="flex items-baseline justify-between gap-3 px-5 pb-3 pt-5">
        <span className="text-lg font-bold">Your week</span>
        <span className="text-sm text-navy/75">Example, tap a visit</span>
      </figcaption>
      <div className="grid grid-cols-5 border-y border-line">
        {DAYS.map((day, index) => (
          <div key={day} className="border-line [&:not(:first-child)]:border-l">
            <p className="border-b border-line py-2 text-center text-sm font-semibold">{day}</p>
            <ul className="grid min-h-44 content-start gap-1.5 p-1.5">
              {bookings
                .filter((booking) => booking.day === index)
                .map((booking) => {
                  const order = bookings.indexOf(booking);
                  return (
                    <li key={booking.id}>
                      <button
                        aria-pressed={booking === selected}
                        aria-label={`${day} ${booking.time}, ${booking.job}`}
                        onClick={() => setSelected(booking)}
                        style={{ animationDelay: `${0.25 + order * 0.18}s` }}
                        className="min-h-[4.75rem] w-full animate-booked rounded-md bg-frost px-1.5 py-2 text-left text-[0.8125rem] leading-tight hover:bg-line aria-pressed:bg-navy aria-pressed:text-white sm:px-2.5"
                      >
                        <span className="block tabular-nums">{booking.time}</span>
                        <span className="block break-words font-semibold">{booking.job}</span>
                      </button>
                    </li>
                  );
                })}
            </ul>
          </div>
        ))}
      </div>
      <div className="p-5" aria-live="polite">
        <p className="font-bold">
          {selected.job}, {DAYS[selected.day]} {selected.time}
        </p>
        <dl className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
          {checks.map(([label, value]) => (
            <div key={label} className="flex items-start gap-2 text-[0.9375rem] leading-snug">
              <Check className="mt-0.5 size-4 shrink-0 text-chimney" strokeWidth={3} aria-hidden />
              <div>
                <dt className="inline">{label}: </dt>
                <dd className="inline font-semibold">{value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </figure>
  );
}
