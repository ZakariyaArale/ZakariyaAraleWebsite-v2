import { fireEvent, render, screen, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Footer } from "@/components/Footer";

describe("Footer color theme toggle", () => {
    afterEach(() => {
        cleanup();
        delete document.documentElement.dataset.theme;
    });

    it("toggles the Gojo-inspired theme on and off", async () => {
        render(<Footer />);

        const toggle = screen.getByRole("button", { name: "Turn on Gojo-inspired color theme" });
        fireEvent.click(toggle);

        expect(await screen.findByRole("button", { name: "Turn off Gojo-inspired color theme" })).toHaveAttribute("aria-pressed", "true");
        expect(document.documentElement.dataset.theme).toBe("gojo");
        expect(document.querySelector(".hollow-purple-burst")).toBeInTheDocument();

        fireEvent.click(screen.getByRole("button", { name: "Turn off Gojo-inspired color theme" }));

        expect(await screen.findByRole("button", { name: "Turn on Gojo-inspired color theme" })).toHaveAttribute("aria-pressed", "false");
        expect(document.documentElement.dataset.theme).toBeUndefined();
    });
});