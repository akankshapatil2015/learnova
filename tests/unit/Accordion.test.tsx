// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import Accordion from "@/components/common/Accordion";

describe("Accordion", () => {
  it("follows the WAI-ARIA accordion pattern", async () => {
    const user = userEvent.setup();
    render(<Accordion question="How long is a program?" answer="Six to twelve weeks." />);

    const button = screen.getByRole("button", { name: "How long is a program?" });
    expect(button.closest("h3")).not.toBeNull();
    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("region")).toBeNull();

    await user.click(button);
    const panel = screen.getByRole("region", { name: "How long is a program?" });
    expect(button).toHaveAttribute("aria-expanded", "true");
    expect(button).toHaveAttribute("aria-controls", panel.id);
    expect(panel).toHaveTextContent("Six to twelve weeks.");

    await user.keyboard("{Enter}");
    expect(button).toHaveAttribute("aria-expanded", "false");
  });
});
