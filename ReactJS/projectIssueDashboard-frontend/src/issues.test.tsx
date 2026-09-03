import { describe, it, expect } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Issues from "./Pages/Issues/issue";

// describe("App", () => {
//     it("renders headline", () => {
//         render(<App />);

//         screen.debug();
//     });
// });

describe("something truthy and falsy", () => {
    it("true to be true", () => {
        expect(true).toBe(true);
    });

    it("false to be false", () => {
        expect(false).toBe(false);
    });
});
import { MemoryRouter } from "react-router";
afterEach(() => {
    vi.clearAllMocks();
});
describe("Routes Issues", () => {
    vi.stubGlobal("fetch", vi.fn());
    it("renders Issues page", async () => {
        const issueList = [
            {
                priority: "Low",
                date: "2026-01-15",
                id: 1,
                status: "Active",
                desc: "Fix layout displacement and alignment issues inside global sidebar wrapper.",
                labels: ["IT", "MERN"],
                assignee: "Rahul",
                title: "Telemetry Dashboard UI",
                project: "PROJECT 1",
            },
            {
                priority: "High",
                date: "2026-03-12",
                id: 2,
                status: "Active",
                desc: "Patch expired session handling failure bypassing API token validations.",
                labels: ["IT", "MERN"],
                assignee: "Rahul",
                title: "Telemetry Dashboard UI",
                project: "PROJECT 2",
            },
            {
                priority: "Medium",
                date: "2026-05-01",
                id: 3,
                status: "Active",
                desc: "Optimize full-text indexing latency to improve overall asset search speeds.",
                labels: ["IT", "MERN"],
                assignee: "Rahul",
                title: "Telemetry Dashboard UI",
                project: "PROJECT 3",
            },
            {
                priority: "High",
                date: "2026-02-28",
                id: 4,
                status: "Completed",
                desc: "Investigate database connection leaks stalling backend data analytics ingestion.",
                labels: ["IT", "MERN"],
                assignee: "Rahul",
                title: "Telemetry Dashboard UI",
                project: "PROJECT 4",
            },
            {
                priority: "Low",
                date: "2026-08-14",
                id: 5,
                status: "Active",
                desc: "Re-encode compression configurations across the asset content delivery network.",
                labels: ["IT", "MERN"],
                assignee: "Rahul",
                title: "Telemetry Dashboard UI",
                project: "PROJECT 5",
            },
        ];
        vi.mocked(fetch).mockResolvedValueOnce({
            json: async () => issueList,
            ok: true,
        } as unknown as Response);
        const { container } = render(
            <MemoryRouter>
                <Issues />
            </MemoryRouter>
        );

        await waitFor(() => {
            const card = container.querySelector(".issueCard");
            expect(card).toBeInTheDocument();
        });
    });
    it("Cant render Issues page", async () => {
        vi.mocked(fetch).mockRejectedValue("Fetch Error");
        render(
            <MemoryRouter>
                <Issues />
            </MemoryRouter>
        );
        const error = await screen.findByRole("button", { name: /Retry/i });
        expect(error).toBeInTheDocument();
        expect(fetch).toHaveBeenCalled();
    });
    it("Retry calls fetch", async () => {
        vi.mocked(fetch).mockRejectedValue("Fetch Error");
        render(
            <MemoryRouter>
                <Issues />
            </MemoryRouter>
        );
        await userEvent.click(
            await screen.findByRole("button", { name: /Retry/i })
        );
        expect(fetch).toHaveBeenCalledTimes(2);
    });
});
