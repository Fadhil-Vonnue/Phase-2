import { describe, it, expect } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Issues from "./Pages/Issues/issue";

import { MemoryRouter } from "react-router";
beforeEach(() => {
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
            desc: "Investigate database connection across leaks stalling backend data analytics ingestion.",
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
});
afterEach(() => {
    vi.clearAllMocks();
});
describe("Filtering Issues", () => {
    vi.stubGlobal("fetch", vi.fn());
    it("Filter By Search", async () => {
        const { container } = render(
            <MemoryRouter>
                <Issues />
            </MemoryRouter>
        );

        await waitFor(() => {
            const card = container.querySelector(".issueCard");
            expect(card).toBeInTheDocument();
        });
        await userEvent.type(screen.getByPlaceholderText("Search"), "across");

        await waitFor(() => {
            const card = container.querySelectorAll(".issueCard");
            expect(card.length).toBe(2);
        });
    });
    it("Filter By Priority", async () => {
        const { container } = render(
            <MemoryRouter>
                <Issues />
            </MemoryRouter>
        );

        await waitFor(() => {
            const card = container.querySelector(".issueCard");
            expect(card).toBeInTheDocument();
        });
        const priority = screen.getByLabelText("Priority");

        await userEvent.selectOptions(priority, "Medium");
        await waitFor(() => {
            const card = container.querySelectorAll(".issueCard");
            expect(card.length).toBe(1);
        });
    });
    it("Filter By Status", async () => {
        const { container } = render(
            <MemoryRouter>
                <Issues />
            </MemoryRouter>
        );

        await waitFor(() => {
            const card = container.querySelector(".issueCard");
            expect(card).toBeInTheDocument();
        });
        const status = screen.getByLabelText("Status");

        await userEvent.selectOptions(status, "Active");
        await waitFor(() => {
            const card = container.querySelectorAll(".issueCard");
            expect(card.length).toBe(4);
        });
    });
});
