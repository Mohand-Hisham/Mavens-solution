export type EstimateInput = { appointments: number; closeRate: number; jobValue: number };

/** Simple arithmetic on the visitor's own numbers. It is not a promise of results. */
export const estimate = ({ appointments, closeRate, jobValue }: EstimateInput) => {
  const jobs = (appointments * closeRate) / 100;
  return { jobs: Math.round(jobs * 10) / 10, revenue: Math.round(jobs * jobValue) };
};

export const formatMoney = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
