import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import emailjs from "@emailjs/browser";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { Contact } from "@/components/Contact";

vi.mock("@emailjs/browser", () => ({
    default: { send: vi.fn() },
}));

vi.mock("framer-motion", () => ({
    motion: { div: "div" },
    useReducedMotion: () => true,
}));

describe("Contact form", () => {
    beforeEach(() => {
        vi.stubEnv("VITE_EMAILJS_SERVICE_ID", "service_test");
        vi.stubEnv("VITE_EMAILJS_TEMPLATE_ID", "template_test");
        vi.stubEnv("VITE_EMAILJS_PUBLIC_KEY", "public_test");
        vi.mocked(emailjs.send).mockReset();
    });

    afterEach(() => {
        vi.unstubAllEnvs();
    });

    it("sends the form fields through EmailJS and reports success", async () => {
        render(<Contact />);

        fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Ada Lovelace" } });
        fireEvent.change(screen.getByLabelText("Email"), { target: { value: "ada@example.com" } });
        fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Hello from the form." } });
        fireEvent.click(screen.getByRole("button", { name: "Send message" }));

        await waitFor(() => {
            expect(emailjs.send).toHaveBeenCalledWith("service_test", "template_test", {
                name: "Ada Lovelace",
                email: "ada@example.com",
                message: "Hello from the form.",
            }, "public_test");
        });
        expect(await screen.findByRole("status")).toHaveTextContent("Your message has been sent.");
    });
});