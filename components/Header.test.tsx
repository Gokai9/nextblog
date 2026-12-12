import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { render, cleanup, screen, fireEvent, waitFor, within } from "@testing-library/react";
import { usePathname } from "next/navigation";
import Header from "./Header";

vi.mock("next/navigation", () => ({
  usePathname: vi.fn(),
}));

const mockedUsePathname = vi.mocked(usePathname);

beforeEach(() => {
  vi.stubGlobal(
    "matchMedia",
    vi.fn((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  );
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("Header", () => {
  it("renders desktop nav links with aria-current on the active link", () => {
    mockedUsePathname.mockReturnValue("/blog");

    render(<Header />);

    const links = screen.getAllByRole("link", { name: /^(Home|Blog|Projects|About)$/i });
    expect(links).toHaveLength(4);
    const blog = screen.getByRole("link", { name: /^Blog$/i });
    expect(blog).toHaveAttribute("aria-current", "page");
    const home = screen.getByRole("link", { name: /^Home$/i });
    expect(home).not.toHaveAttribute("aria-current");
  });

  it("highlights the active link in the mobile drawer", async () => {
    mockedUsePathname.mockReturnValue("/projects");

    render(<Header />);

    // Drawer is closed by default on mobile (hamburger present, dialog absent).
    expect(screen.queryByRole("dialog")).toBeNull();

    const hamburger = screen.getByRole("button", { name: /toggle navigation menu/i });
    fireEvent.click(hamburger);

    await waitFor(() => expect(screen.getByRole("dialog")).toBeInTheDocument());

    const dialog = screen.getByRole("dialog");
    const projects = within(dialog).getByRole("link", { name: /^Projects$/i });
    expect(projects).toHaveAttribute("aria-current", "page");
  });

  it("opens the mobile drawer on hamburger click and closes it via the close button", async () => {
    mockedUsePathname.mockReturnValue("/");

    render(<Header />);

    expect(screen.queryByRole("dialog")).toBeNull();

    const hamburger = screen.getByRole("button", { name: /toggle navigation menu/i });
    fireEvent.click(hamburger);

    await waitFor(() => expect(screen.getByRole("dialog")).toBeInTheDocument());

    const closeButton = screen.getByRole("button", { name: /close drawer/i });
    fireEvent.click(closeButton);

    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("closes the mobile drawer when a link is clicked", async () => {
    mockedUsePathname.mockReturnValue("/");

    render(<Header />);

    const hamburger = screen.getByRole("button", { name: /toggle navigation menu/i });
    fireEvent.click(hamburger);

    await waitFor(() => expect(screen.getByRole("dialog")).toBeInTheDocument());

    const dialog = screen.getByRole("dialog");
    const about = within(dialog).getByRole("link", { name: /^About$/i });
    fireEvent.click(about);

    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("renders nothing in the drawer when closed (no dialog mounted)", () => {
    mockedUsePathname.mockReturnValue("/");

    render(<Header />);

    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
