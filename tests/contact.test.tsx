import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Contact } from "@/components/Contact";
import { estimate } from "@/lib/estimate";

const type = (label: RegExp, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });

const fill = () => {
  type(/first name/i, "Sam");
  type(/last name/i, "Rivera");
  type(/phone/i, "2145550142");
  type(/^email/i, "sam@example.com");
  type(/company/i, "Rivera Roofing");
};
const send = () => fireEvent.click(screen.getByRole("button", { name: /request my call/i }));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("contact form", () => {
  it("shows errors and sends nothing when it is empty", () => {
    const fetch = vi.fn();
    vi.stubGlobal("fetch", fetch);
    render(<Contact note="" />);
    send();
    expect(screen.getByText("Enter your first name")).toBeTruthy();
    expect(document.activeElement?.getAttribute("name")).toBe("firstName");
    expect(fetch).not.toHaveBeenCalled();
  });

  it("sends the request and confirms it", async () => {
    const fetch = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetch);
    render(<Contact note="About 12 appointments" />);
    fill();
    send();
    expect(await screen.findByText("We got your request")).toBeTruthy();
    expect(JSON.parse(fetch.mock.calls[0][1].body)).toMatchObject({
      company: "Rivera Roofing",
      message: "About 12 appointments",
      website: "",
    });
  });

  it("keeps what was typed when sending fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 502 }));
    render(<Contact note="" />);
    fill();
    send();
    await waitFor(() => expect(screen.getByRole("alert")).toBeTruthy());
    expect((screen.getByLabelText(/company/i) as HTMLInputElement).value).toBe("Rivera Roofing");
  });
});

describe("estimate", () => {
  it("multiplies the visitor's own numbers", () => {
    expect(estimate({ appointments: 12, closeRate: 30, jobValue: 9000 })).toEqual({ jobs: 3.6, revenue: 32400 });
  });
});
