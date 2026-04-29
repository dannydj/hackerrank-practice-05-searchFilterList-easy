import { useEffect, useState } from 'react'
import type { Product } from '../types'

type SearchFilterListProps = {
  items: Product[]
}

/**
 * SearchFilterList
 *
 * Renders a search input and a list of products. The list must update
 * (case-insensitively) as the user types. Implementation is intentionally
 * incomplete — make the failing tests in
 * `SearchFilterList.test.tsx` pass.
 *
 * Required behavior (see tests for full spec):
 *  - A search <input type="search"> with accessible label "Search products".
 *  - A status region announcing the visible result count, e.g.
 *    "8 results" / "1 result" / "No results".
 *  - A <ul> containing one <li> per visible product (use the product name
 *    as the visible text). Each <li> should have role="listitem".
 *  - Filtering matches the query as a case-insensitive substring of
 *    `product.name`. Whitespace-only queries should be treated as empty.
 *  - When no products match, hide the list and show an empty state with
 *    the text "No results".
 */
export function SearchFilterList({ items }: SearchFilterListProps) {
  // TODO: store the search query in component state (controlled input)
  const [searchText, setSearchText] = useState('')

  // TODO: derive the filtered list from `items` and the query
  //       - case-insensitive substring match against `name`
  //       - trim the query; treat whitespace-only as empty
  const [visible, setVisible] = useState<Product[]>(items)

  // TODO: build a result count message:
  //       - 0     -> "No results"
  //       - 1     -> "1 result"
  //       - other -> `${n} results`
  const [resultMessage, setResultMessage] = useState('')

  useEffect(() => {
    if (searchText) {
      const currentProducts = [...visible].filter(product => product.name.toLowerCase().includes(searchText.toLowerCase().trim()))
      setVisible(currentProducts)
      setResultMessage(generateResultCountMessage(currentProducts.length))
      return
    }
    setVisible(items)
    setResultMessage(generateResultCountMessage(items.length))
  }, [searchText])

  const generateResultCountMessage = (counter: number): string => {
    if (counter === 0) {
      return 'No results'
    }
    if (counter === 1) {
      return '1 result'
    }
    return `${counter} results`
  }

  return (
    <div>
      {/* TODO: render an accessible <input type="search"> with label
          "Search products". The input must be controlled by state. */}
      <input type='search' role='searchbox' aria-label='Search products' value={searchText} onChange={event => setSearchText(event.target.value)} />

      {/* TODO: render the result count inside a live region
          (role="status") so screen readers announce updates. */}
      <p role='status'>{resultMessage}</p>

      {/* TODO: render <ul> of <li> when there are matches.
          Render an empty state element with text "No results" otherwise. */}
      {visible.length > 0 && (
        <ul>
          {visible.map(product => (
            <li key={product.id}>{product.name}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
