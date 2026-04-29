import { SearchFilterList } from "./components/SearchFilterList";
import { PRODUCTS } from "./data/products";

export function App() {
  return (
    <main>
      <h1>Product Catalog</h1>
      <SearchFilterList items={PRODUCTS} />
    </main>
  );
}
