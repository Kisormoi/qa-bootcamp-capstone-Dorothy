## Defect Reports – Toolshop Release 2.4

### Defect 001: Category filter displays unrelated products*

- **Where:** Category filter.
- **Environment:** Windows desktop, Chrome (version 158); 10 December 2026; https://practicesoftwaretesting.com/
- **Steps to repeat:**
  1. Open the Toolshop website.
  2. Navigate to the product catalogue.
  3. Select a product category.Test data: Category: "Hand tools" , sub-category : "Hand Saw"
  4. view the displayed products.
- **Expected:** Only products belonging to the selected category should be displayed (source: Capstone brief).
- **Actual:** Some displayed products are not related to the selected category.
- **Evidence:** TS-017.png
- **Severity:** Medium – The category filter does not return accurate results, making it difficult for shoppers to find products within their chosen category.
<<<<<<< HEAD
=======
- **Workaround:** Use the product search to find the required product instead of relying only on category filtering.
>>>>>>> 1d984e8 (Added release-recommendation and updated defect.md with workaround)

### Defect 002: Maximum price resets after performing a product search

- **Where:** Price range filter and product search.
- **Environment:** Windows desktop, Chrome (version 158); 10 December 2026; https://practicesoftwaretesting.com/
- **Steps to repeat:**
  1. Open the Toolshop website.
  2. Set a price range with a maximum price $30.
  3. Enter the name of an existing product in the search field.Test data "wood"
  4. Perform the search.
  5. view the maximum price value and displayed products.
- **Expected:** The selected price range should remain unchanged, and the displayed products should match both the search term and the selected price range (source: Product owner answer).
- **Actual:** After performing the product search, the minimum price automatically resets to 100 instead of retaining the previously selected value and products with price more $30 are displayed
- **Evidence:** TS-022.png
- **Severity:** Medium – The application does not retain the selected filter when search is performed. This affects combined search and filtering functionality and may result in incorrect product results.
- **Workaround:** Apply the search first, then re-enter the minimum price after searching.

### Defect 003: Searching using middle characters of a product name returns no results

<<<<<<< HEAD
### Defect 003: Searching using middle characters of a product name returns no results

=======
>>>>>>> 1d984e8 (Added release-recommendation and updated defect.md with workaround)
- **Where:** Search field.
- **Environment:** Windows desktop, Chrome (version 158); 10 December 2026; https://practicesoftwaretesting.com/
- **Steps to repeat:**
  1. Open the Toolshop website.
  2. Enter middle characters of an existing product name in the search field. Test data: "ombinat"
  3. Perform the search.
  4. view the displayed results.
- **Expected:** Products matching the entered search term should be displayed (source: Product owner answer).
- **Actual:** No products are displayed, even though the search term consists of characters from an existing product name.
- **Evidence:** TS-024.png
- **Severity:** Medium – Shoppers may fail to find existing products when they search using characters from the middle of a product name rather than the beginning.
<<<<<<< HEAD

=======
- **Workaround:** Search using the beginning of the product name or the full product name.
>>>>>>> 1d984e8 (Added release-recommendation and updated defect.md with workaround)
