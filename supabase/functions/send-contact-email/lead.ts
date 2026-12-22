// Rules for a strategy call request. The form and the Edge Function both use this file,
// so they can never disagree. Keep it free of imports: Deno and Vite both load it.

export type Lead = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  trade: string;
  area: string;
  volume: string;
  message: string;
};

export type LeadErrors = Partial<Record<keyof Lead, string>>;

const LIMITS: Record<keyof Lead, number> = {
  firstName: 60,
  lastName: 60,
  email: 254,
  phone: 30,
  company: 120,
  trade: 60,
  area: 120,
  volume: 40,
  message: 2000,
};

/** Keeps known fields only, as trimmed single-purpose strings of a safe length. */
export const cleanLead = (input: unknown): Lead => {
  const source = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>;
  const entries = Object.entries(LIMITS).map(([key, limit]) => {
    const value = typeof source[key] === "string" ? (source[key] as string).trim() : "";
    const text = key === "message" ? value : value.replace(/\s+/g, " ");
    return [key, text.slice(0, limit)];
  });
  return Object.fromEntries(entries) as Lead;
};

export const checkLead = (lead: Lead): LeadErrors => {
  const errors: LeadErrors = {};
  const digits = lead.phone.replace(/\D/g, "").length;

  if (!lead.firstName) errors.firstName = "Enter your first name";
  if (!lead.lastName) errors.lastName = "Enter your last name";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lead.email)) {
    errors.email = "Enter an email like you@company.com";
  }
  if (digits < 10 || digits > 15 || /[^\d\s()+.x-]/i.test(lead.phone)) {
    errors.phone = "Enter a phone number with its area code";
  }
  if (!lead.company) errors.company = "Enter your company name";
  return errors;
};

const escapeHtml = (text: string) =>
  text.replace(
    /[&<>"']/g,
    (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]!,
  );

export const buildEmail = (lead: Lead) => {
  const rows = [
    ["Name", `${lead.firstName} ${lead.lastName}`],
    ["Company", lead.company],
    ["Trade", lead.trade],
    ["Service area", lead.area],
    ["Phone", lead.phone],
    ["Email", lead.email],
    ["Monthly goal", lead.volume],
    ["Message", lead.message],
  ].filter(([, value]) => value);

  return {
    subject: `Strategy call request: ${lead.firstName} ${lead.lastName}, ${lead.company}`,
    text: rows.map(([label, value]) => `${label}: ${value}`).join("\n"),
    html: `<h1>Strategy call request</h1><table>${rows
      .map(
        ([label, value]) =>
          `<tr><th align="left" valign="top">${label}</th><td>${escapeHtml(value).replace(/\n/g, "<br>")}</td></tr>`,
      )
      .join("")}</table><p>Reply to this email to answer ${escapeHtml(lead.firstName)}.</p>`,
  };
};
