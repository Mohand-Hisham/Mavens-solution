import { describe, expect, it } from "vitest";
import { buildEmail, checkLead, cleanLead } from "../supabase/functions/send-contact-email/lead";

const valid = {
  firstName: "Sam",
  lastName: "Rivera",
  email: "sam@example.com",
  phone: "(214) 555-0142",
  company: "Rivera Roofing",
};

describe("lead rules", () => {
  it("accepts a complete request", () => {
    expect(checkLead(cleanLead(valid))).toEqual({});
  });

  it("names every missing required field", () => {
    expect(Object.keys(checkLead(cleanLead({})))).toEqual([
      "firstName", "lastName", "email", "phone", "company",
    ]);
  });

  it.each(["555-0142", "call me maybe", "123456789012345678"])("refuses the phone %s", (phone) => {
    expect(checkLead(cleanLead({ ...valid, phone })).phone).toBeTruthy();
  });

  it.each(["sam@", "sam@example", "sam example.com"])("refuses the email %s", (email) => {
    expect(checkLead(cleanLead({ ...valid, email })).email).toBeTruthy();
  });

  it("drops unknown fields, non-text values and extra length", () => {
    const lead = cleanLead({ ...valid, admin: true, company: { $ne: "" }, message: "x".repeat(9999) });
    expect(lead).not.toHaveProperty("admin");
    expect(lead.company).toBe("");
    expect(lead.message).toHaveLength(2000);
    expect(cleanLead(null).email).toBe("");
  });

  it("keeps line breaks out of the subject", () => {
    const { subject } = buildEmail(cleanLead({ ...valid, firstName: "Sam\r\nBcc: x@example.com" }));
    expect(subject).not.toMatch(/[\r\n]/);
  });

  it("escapes HTML in the email", () => {
    const { html, text } = buildEmail(cleanLead({ ...valid, message: '<img src=x onerror="a()">\nLine 2' }));
    expect(html).not.toContain("<img");
    expect(html).toContain("&lt;img src=x onerror=&quot;a()&quot;&gt;<br>Line 2");
    expect(text).toContain("Phone: (214) 555-0142");
    expect(text).not.toContain("Trade:");
  });
});
