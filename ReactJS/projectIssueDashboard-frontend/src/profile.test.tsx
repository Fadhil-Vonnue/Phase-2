import { describe, it, expect } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Login from "./Pages/Login/login";

// describe("App", () => {
//     it("renders headline", () => {
//         render(<App />);

//         screen.debug();
//     });
// });
const navigateMock = vi.fn();

vi.mock("react-router", async () => {
    const actual =
        await vi.importActual<typeof import("react-router")>("react-router");

    return {
        ...actual,
        useNavigate: () => navigateMock,
    };
});

import { MemoryRouter } from "react-router";
afterEach(() => {
    vi.clearAllMocks();
});
describe("Routes Login", () => {
    vi.stubGlobal("fetch", vi.fn());
    it("renders Login page", async () => {
        render(
            <MemoryRouter>
                <Login />
            </MemoryRouter>
        );

        const error = await screen.findByRole("button", { name: /submit/i });
        expect(error).toBeInTheDocument();
    });
    it("Redirects to Login when response fails", async () => {
        vi.mocked(fetch).mockResolvedValueOnce({
            ok: false,
            status: 400,
            json: async () => ({}),
        } as Response);
        render(
            <MemoryRouter>
                <Login />
            </MemoryRouter>
        );
        await userEvent.click(
            await screen.findByRole("button", { name: /submit/i })
        );
        await waitFor(() => {
            expect(navigateMock).toHaveBeenCalledWith("/login");
        });
    });
    it("Successfull Login", async () => {
        vi.mocked(fetch).mockResolvedValueOnce({
            ok: true,
            status: 200,
            json: async () => ({
                email: "rahul.menon@gmail.com",
                name: "Rahul Menon",
                role: "Backend Developer",
                phone: "+91 98765 43210",
                location: "Kochi, Kerala",
                joined: new Date("2026-05-20"),
                department: "Engineering",
                avatar: "https://i.pravatar.cc/250?u=mail@ashallendesign.co.uk",
            }),
        } as Response);
        render(
            <MemoryRouter>
                <Login />
            </MemoryRouter>
        );
        await userEvent.click(
            await screen.findByRole("button", { name: /submit/i })
        );
        await waitFor(() => {
            expect(navigateMock).toHaveBeenCalledWith("/projects");
        });
    });
});
