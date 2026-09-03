import { describe, it, expect } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Issues from "./Pages/Issues/issue";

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
        vi.mocked(fetch).mockResolvedValue({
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
        const add = await screen.findByRole("button", { name: /Add/i });
        await userEvent.click(add);
        const title = await screen.findByLabelText(/title/i);
        await userEvent.type(title, "Test 1");
        const project = await screen.findByLabelText(/project/i);
        await userEvent.type(project, "TEST PROJECT 1");
        const assignee = await screen.findByLabelText(/assignee/i);
        await userEvent.type(assignee, "Tester1");
        const priority = await screen.findByLabelText(/priority/i);
        await userEvent.selectOptions(priority, "High");
        const desc = await screen.findByLabelText(/description/i);
        await userEvent.type(desc, "Test Desc 1");
        const labels = await screen.findByLabelText(/labels/i);
        await userEvent.type(labels, "Test1,Test2,Test3");
        const date = await screen.findByLabelText(/Due Date/i);

        fireEvent.change(date, {
            target: { value: "2026-12-15" },
        });
        expect(date).toHaveValue("2026-12-15");

        const submit = container.querySelector('input[type="submit"]');
        if (submit) await userEvent.click(submit);
        await waitFor(() => {
            expect(fetch).toHaveBeenCalledTimes(2);
        });
    });
});
