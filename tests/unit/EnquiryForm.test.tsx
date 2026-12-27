// @vitest-environment jsdom
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { submitEnquiry } from "@/app/actions/enquiry";

vi.mock("@/app/actions/enquiry", () => ({ submitEnquiry: vi.fn() }));

beforeEach(() => {
  vi.mocked(submitEnquiry).mockResolvedValue({ status: "success", message: "Thanks! We'll be in touch." });
});

describe("EnquiryForm", () => {
  it("labels every field and links errors to their inputs", async () => {
    const user = userEvent.setup();
    render(<EnquiryForm />);

    await user.click(screen.getByRole("button", { name: "Enquire Now" }));

    const name = screen.getByLabelText(/Full name/);
    expect(name).toHaveAttribute("aria-invalid", "true");
    expect(name).toHaveAccessibleDescription("Please enter your full name.");
    expect(screen.getByLabelText(/Work email/)).toHaveAccessibleDescription("Please enter a valid email address.");
    expect(screen.getByLabelText(/Training needs/)).not.toHaveAttribute("aria-invalid", "true");
  });

  it("blocks an invalid submit and focuses the first invalid field", async () => {
    const user = userEvent.setup();
    render(<EnquiryForm />);

    await user.type(screen.getByLabelText(/Full name/), "Asha Rao");
    await user.click(screen.getByRole("button", { name: "Enquire Now" }));

    expect(screen.getByLabelText(/Work email/)).toHaveFocus();
    expect(submitEnquiry).not.toHaveBeenCalled();
  });

  it("clears an error as soon as the field becomes valid", async () => {
    const user = userEvent.setup();
    render(<EnquiryForm />);

    await user.click(screen.getByRole("button", { name: "Enquire Now" }));
    await user.type(screen.getByLabelText(/Company/), "Acme");

    expect(screen.getByLabelText(/Company/)).not.toHaveAttribute("aria-invalid", "true");
    expect(screen.getByLabelText(/Full name/)).toHaveAttribute("aria-invalid", "true");
  });

  it("submits a valid enquiry and announces the result", async () => {
    const user = userEvent.setup();
    render(<EnquiryForm />);

    await user.type(screen.getByLabelText(/Full name/), "Asha Rao");
    await user.type(screen.getByLabelText(/Work email/), "asha@acme.example");
    await user.type(screen.getByLabelText(/Company/), "Acme");
    await user.click(screen.getByRole("button", { name: "Enquire Now" }));

    // The status region is always rendered (empty), so wait for its text rather than its presence.
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("Thanks! We'll be in touch."));
    const sent = vi.mocked(submitEnquiry).mock.calls[0][1];
    expect(Object.fromEntries(sent)).toMatchObject({ name: "Asha Rao", email: "asha@acme.example", company: "Acme" });
  });

  it("shows the server's errors and refills what the user typed", async () => {
    vi.mocked(submitEnquiry).mockResolvedValue({
      status: "error",
      message: "Please correct the highlighted fields.",
      errors: { company: "Please enter your company name." },
      values: { name: "Asha Rao", email: "asha@acme.example", company: "Ac" },
    });
    const user = userEvent.setup();
    render(<EnquiryForm />);

    await user.type(screen.getByLabelText(/Full name/), "Asha Rao");
    await user.type(screen.getByLabelText(/Work email/), "asha@acme.example");
    await user.type(screen.getByLabelText(/Company/), "Ac");
    await user.click(screen.getByRole("button", { name: "Enquire Now" }));

    // The status region is always rendered (empty), so wait for its text rather than its presence.
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("Please correct the highlighted fields."));
    // Focus moves in an effect after the result renders.
    await waitFor(() => expect(screen.getByLabelText(/Company/)).toHaveFocus());
    expect(screen.getByLabelText(/Full name/)).toHaveValue("Asha Rao");
  });

  it("keeps the honeypot out of the accessibility tree and tab order", () => {
    render(<EnquiryForm />);
    const honeypot = document.querySelector<HTMLInputElement>('input[name="website"]')!;

    expect(honeypot).toHaveAttribute("tabindex", "-1");
    expect(honeypot.closest("[aria-hidden]")).not.toBeNull();
    expect(screen.queryByRole("textbox", { name: /Leave this field empty/ })).toBeNull();
  });
});
