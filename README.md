# Exercise: Search Filter List

## Estimated Time

**20–30 minutes** (Level 1 — Warm-up)

## Context

You are working on a small product catalog page for an e-commerce site. The
team needs a reusable list component that lets shoppers narrow down a
collection of products by typing into a search box. The data is already
loaded — your job is to wire the input, the filtered list, and the
result-count message together.

## Goal

Make all tests in `src/components/SearchFilterList.test.tsx` pass by
completing the `SearchFilterList` component.

You should not need to install extra libraries, change the test file, or
build a backend.

## User Stories

- As a user, I can see all products in the catalog when I open the page.
- As a user, I can type into a search box to filter products by name.
- As a user, I can see how many products currently match my search.
- As a user, I am told when no products match my search.
- As a screen reader user, I can hear the result count update as I type.

## Acceptance Criteria

- [ ] An `<input type="search">` is rendered with the accessible name
      `Search products`.
- [ ] The input is **controlled** (its value is owned by component state).
- [ ] On initial render, every product passed via the `items` prop is
      visible, one `<li>` per product, with the product name as text.
- [ ] Filtering uses a **case-insensitive substring match** against
      `product.name`.
- [ ] Leading/trailing whitespace in the query is ignored. A query that is
      only whitespace is treated as empty (i.e. show everything).
- [ ] A live region (`role="status"`) displays:
  - `"No results"` when 0 items match
  - `"1 result"` when exactly 1 item matches
  - `"N results"` when N > 1 items match
- [ ] When 0 items match, the `<ul>` is **not rendered** and an empty-state
      element with the text `No results` is shown instead.

## File Structure

```txt
src/
  App.tsx
  main.tsx
  setupTests.ts
  styles.css
  types.ts
  components/
    SearchFilterList.tsx        <- implement here
    SearchFilterList.test.tsx   <- do not modify
  data/
    products.ts
```

## Commands

```bash
npm install
npm test          # watch mode
npm run test:run  # single run (use this to verify all tests pass)
npm run dev       # optional: open the app in the browser
```

## What I Should Implement

Only the `SearchFilterList` component. Look for the `TODO` comments in
`src/components/SearchFilterList.tsx`:

- Add a controlled `<input type="search">` with an accessible label.
- Store the query in state.
- Derive the visible list from `items` + the (trimmed) query using a
  case-insensitive substring match.
- Compute and render the result-count message in the existing
  `role="status"` element.
- Render the list when there are matches, or the empty state otherwise.

Do **not** modify `SearchFilterList.test.tsx`.

## Evaluation Rubric

| Area                         | Positive Signal                                                                  | Concern                                                       |
| ---------------------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| Problem Understanding        | Reads tests + spec, asks about edge cases (whitespace, count grammar) up front.  | Starts coding before reading the tests.                       |
| Algorithmic Approach         | Treats the visible list and message as derived state from `items` + query.       | Mirrors `items` into local state and mutates it on each keystroke. |
| Coding Fluency               | Uses `useState`, controlled input, and `.filter` cleanly with TypeScript.        | Fights types, reaches for refs/imperative DOM access.         |
| Communication                | Narrates the controlled-input pattern and the empty-state branch.                | Goes silent; tests fail without a clear hypothesis.           |
| Edge Cases & Testing         | Handles whitespace-only queries, the singular "1 result" case, and `items=[]`.   | Only handles the happy path; misses the empty state.          |
| Frontend Architecture        | Keeps `SearchFilterList` focused; uses semantic HTML and an accessible label.    | Adds unrelated state, prop drilling, or non-semantic markup.  |

## Notes / Hints

- This is a Level 1 warm-up — a single `useState` and a derived array are
  enough. You don't need `useMemo`, debouncing, Redux, or routing.
- "Accessible name" for a `searchbox` can come from a visible `<label>` tied
  via `htmlFor` / `id`, an `aria-label`, or `aria-labelledby`. Pick one.
- The tests use Testing Library queries by **role** and **accessible name**,
  so prefer semantic HTML over divs with custom attributes.
