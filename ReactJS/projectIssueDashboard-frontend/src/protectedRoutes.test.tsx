import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import App from "./App";
import AuthProvider from "./AuthProvider";

// describe("App", () => {
//     it("renders headline", () => {
//         render(<App />);

//         screen.debug();
//     });
// });

import { MemoryRouter } from "react-router";
afterEach(() => {
    vi.clearAllMocks();
});
describe("Routes App", () => {
    vi.stubGlobal("fetch", vi.fn());
    it("renders Projects page", async () => {
        const projectList = [
            {
                title: "Project Helios: API Gateway Engine",
                id: 1,
                status: "Active",
                desc: "Core routing and authentication tier handling global cluster traffic.",
            },
        ];
        vi.mocked(fetch)
            .mockResolvedValueOnce({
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
                    avatar: "https://i.pravatar.cc/250",
                }),
            } as Response)
            .mockResolvedValueOnce({
                ok: true,
                status: 200,
                json: async () => projectList,
            } as Response);

        render(
            <MemoryRouter initialEntries={["/projects"]}>
                <AuthProvider>
                    <App />
                </AuthProvider>
            </MemoryRouter>
        );

        expect(
            await screen.findByText("Project Helios: API Gateway Engine")
        ).toBeInTheDocument();
    });
    it("renders Login page", async () => {
        vi.mocked(fetch).mockResolvedValueOnce({
            ok: false,
            status: 400,
        } as Response);

        render(
            <MemoryRouter initialEntries={["/projects"]}>
                <AuthProvider>
                    <App />
                </AuthProvider>
            </MemoryRouter>
        );
        const error = await screen.findByRole("button", { name: /submit/i });
        expect(error).toBeInTheDocument();
    });
});
