import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SearchFilterList } from "./SearchFilterList";
import type { Product } from "../types";

const ITEMS: Product[] = [
  { id: "1", name: "Apple iPhone 15", category: "Electronics" },
  { id: "2", name: "Samsung Galaxy S24", category: "Electronics" },
  { id: "3", name: "Sony WH-1000XM5", category: "Audio" },
  { id: "4", name: "Apple AirPods Pro", category: "Audio" },
  { id: "5", name: "Dell XPS 13", category: "Computers" },
];

function renderList(items: Product[] = ITEMS) {
  return render(<SearchFilterList items={items} />);
}

describe("SearchFilterList", () => {
  it("renders an accessible search input labeled 'Search products'", () => {
    renderList();
    const input = screen.getByRole("searchbox", { name: /search products/i });
    expect(input).toBeInTheDocument();
    expect(input).toHaveValue("");
  });

  it("renders all items by default, one <li> per item", () => {
    renderList();
    const list = screen.getByRole("list");
    const listItems = within(list).getAllByRole("listitem");
    expect(listItems).toHaveLength(ITEMS.length);
    expect(listItems[0]).toHaveTextContent("Apple iPhone 15");
  });

  it("shows the total result count on initial render", () => {
    renderList();
    expect(screen.getByRole("status")).toHaveTextContent("5 results");
  });

  it("filters items by case-insensitive substring of name", async () => {
    const user = userEvent.setup();
    renderList();

    const input = screen.getByRole("searchbox", { name: /search products/i });
    await user.type(input, "apple");

    const listItems = within(screen.getByRole("list")).getAllByRole("listitem");
    expect(listItems).toHaveLength(2);
    expect(listItems[0]).toHaveTextContent("Apple iPhone 15");
    expect(listItems[1]).toHaveTextContent("Apple AirPods Pro");
  });

  it("updates the result count as the user types", async () => {
    const user = userEvent.setup();
    renderList();

    const input = screen.getByRole("searchbox", { name: /search products/i });
    const status = screen.getByRole("status");

    await user.type(input, "apple");
    expect(status).toHaveTextContent("2 results");

    await user.clear(input);
    await user.type(input, "sony");
    expect(status).toHaveTextContent("1 result");
    expect(status).not.toHaveTextContent("results");
  });

  it("shows an empty state when nothing matches", async () => {
    const user = userEvent.setup();
    renderList();

    const input = screen.getByRole("searchbox", { name: /search products/i });
    await user.type(input, "zzzzz");

    expect(screen.queryByRole("list")).not.toBeInTheDocument();
    expect(screen.getByText(/no results/i)).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("No results");
  });

  it("treats whitespace-only queries as empty (shows all items)", async () => {
    const user = userEvent.setup();
    renderList();

    const input = screen.getByRole("searchbox", { name: /search products/i });
    await user.type(input, "   ");

    const listItems = within(screen.getByRole("list")).getAllByRole("listitem");
    expect(listItems).toHaveLength(ITEMS.length);
    expect(screen.getByRole("status")).toHaveTextContent("5 results");
  });

  it("ignores leading/trailing whitespace when filtering", async () => {
    const user = userEvent.setup();
    renderList();

    const input = screen.getByRole("searchbox", { name: /search products/i });
    await user.type(input, "  sony  ");

    const listItems = within(screen.getByRole("list")).getAllByRole("listitem");
    expect(listItems).toHaveLength(1);
    expect(listItems[0]).toHaveTextContent("Sony WH-1000XM5");
  });

  it("renders the empty state when items is an empty array", () => {
    renderList([]);
    expect(screen.queryByRole("list")).not.toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("No results");
  });
});
