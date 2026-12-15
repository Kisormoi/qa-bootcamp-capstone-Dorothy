## 1. Scope 
This test plan covers:
 1. Product search: Verify shoppers can find products using full and partial product names, search with uppercase and lowercase letters.
 2. Price filters: Verify that shoppers can filter products by price and the displayed products fall within the selected range.
 3. Sorting: Verify that products are displayed in correct order when sorting by price from Lowest to highest and highest to lowest and also when  sorting names in ascending(A - Z ) and descending(Z-A) order
 4. Out-of-stock products: Verify that out-of-stock appear in catalogue and are clearly identified.
 5.  Category filter: Verify products are assigned to correct categories and can be found when browsing by  category.
 6.  Pagination and sorting: Verify what happens when shoppers change the sorting order while viewing another page of products
 7.  Search and price filter: Verify whether price range updates correctly when shopper searches fo a product.
 8.  No search results: Verify correct message displayed when shopper searches for a product that does not exist.
    
Testing will focus on observable functional behaviour through the user interface and relevant product API endpoints.

## 2. Exclusions

The following features are excluded from the test:
  
  1. Shopping cart: I will not test adding , removing or updating products into the shopping cart because cart functionality is outside the selected feature scope
  2. Checkout Process: I will not test checkout process as it relates to complteing purchases and its outside the selected feature scope
  3. User Registration and Login: Will not test account creation, login , password reset as they are out of selected feature scope
  4. Performance testing: I will not test how the application performs under heavy traffic as the scope is on functional testing.

## 3. Assumptions

The following points are the assumptions untill confirmed by the product owner or documented in requirements:
 
 1. Changing the sorting order result should return to the first page to avoid displaying results in wrong page.
 2. Every product is assigned to atleast one category
 3. Out-of-stock products remain visible in search and filtered results, with their availability status clearly indicated.
 4. When the minimum price exceeds the maximum price, the system automatically swaps the values so that the lower value becomes the minimum and the higher value becomes the maximum. This behaviour was observed during testing and is awaiting Product Owner confirmation.
 


## 4. Risks

The following table lists the identified risks, their likelihood and impact, why they matter to shoppers and the test ideas I will use to investigate them.

| **Risk** | **Likelihood** | **Impact** | **Why** | **A Test Idea** |
| Ranking | Risk | Likelihood | Impact | Why | A Test Idea |
|---|---|---|---|---|---|
| 1 | Search returns incorrect products not related to the search | Medium | High | Search results depend on matching the shopper's search term. Incorrect matching could prevent shoppers from finding products. | Search for an existing product and verify that the returned product names match the search term. |
| 2 | Price filter returns products outside the selected price range | Medium | High | Search and price filtering do not behave consistently depending on which is applied first. Testing has already revealed an issue with this interaction. | Select a price range and verify that the displayed products fall within the selected price range. |
| 3 | Sorting displays products in the wrong order | Medium | High | Sorting depends on products being arranged correctly by price. Incorrect ordering could make it difficult for shoppers to compare prices. | Search for products in ascending and descending order of price and verify how the products are displayed. |
| 4 | Out-of-stock products appear without being clearly identified | Medium | High | Shoppers may assume displayed products are available if stock information is missing or unclear. This needs verification through testing. | Check whether out-of-stock products are displayed and whether their availability is clearly identified. |
| 5 | Products are not categorised or assigned to incorrect categories | Medium | Medium | Incorrect category assignments could prevent shoppers from finding products when browsing. The likelihood needs verification through category testing. | Check that products are assigned to the correct category and that no products are left uncategorised. |
| 6 | Search and price range interaction produces incorrect results | Medium | Medium | Testing has confirmed that applying a price range before searching does not work correctly, while applying it after searching works. | Search for a product and observe whether the price range changes to reflect the search results. |
| 7 | Searching with uppercase or lowercase letters produces inconsistent results | Medium | Medium | Search behaviour may depend on how search terms are entered. Case sensitivity has not yet been fully established. | Search for the same product using uppercase, lowercase and mixed-case letters and compare the results. |
| 8 | Searching for a product that does not exist displays an unclear response | Medium | Low | Shoppers may not understand why no products appear if the application does not provide a clear message. | Search for a product that does not exist and verify that a clear no-results message appears. |

## 5. Scenarios

The following scenarios will be used to verify product search, price filtering, sorting, out-of-stock products, category filtering and interactions between filters.

| **ID** | **Scenario** | **Expected Result** | **Expected Result Source** | **Automated/Manual Testing** | **Actual Results** | **Execution Results** | **Evidence** |
|---|---|---|---|---|---|---|---|
| TS-001 | Search using the full name of an existing product. | The matching product should be displayed. | Assumption| Automated | Matching products are displayed. | Pass | |
| TS-002 | Search using part of an existing product name. | Products matching the partial search term are displayed. | Product Owner answer | Automated | Products matching the partial search term are displayed. | Pass | |
| TS-003 | Search using a lowercase product name. | Matching products are displayed regardless of letter casing. | Product Owner answer | Automated | Matching products are displayed regardless of letter casing. | Pass | |
| TS-004 | Search using an uppercase product name. | Matching products are displayed regardless of letter casing. | Product Owner answer | Automated | Matching products are displayed regardless of letter casing. | Pass | |
| TS-005 | Search using a product name that does not exist. | No products should be displayed, and a clear message should appear when no matching product exists. | Product Owner answer | Automated | No products are displayed. | Pass | |
| TS-011 | Search using an empty search field. | The application handles an empty search correctly and displays the full catalogue. | Product Owner answer | Manual | The full catalogue is displayed. | Pass | TS-011.png |
| TS-007 | Filter products using a valid minimum and maximum price. | Only products within the selected price range are displayed. | The brief | Manual | Products within the selected price range are displayed. | Pass | TS-007.png |
| TS-008 | Set a minimum price higher than the maximum price. | The minimum and maximum price values should automatically swap, so the lower value becomes the minimum and the higher value becomes the maximum. | Assumption – awaiting Product Owner confirmation | Manual | The minimum and maximum price values automatically swap. | Pass | TS-008.png |
| TS-009 | Filter using a price range where no products exist. | No products are displayed, and the application handles the empty result correctly. | Product Owner answer | Manual | No products are displayed. | Pass | TS-009.png |
| TS-010 | Set the maximum price to the lowest available product price. | Products within the selected price range are displayed. | Assumption | Manual | The product within the selected range is displayed. | Pass | TS-010.png |
| TS-006 | Sort products by price from lowest to highest. | Products are displayed in ascending order of price. | The brief | Automated | Products are displayed in ascending order of price. | Pass | |
| TS-012 | Sort products by price from highest to lowest. | Products are displayed in descending order of price. | The brief | Manual | Products are displayed in descending order of price. | Pass | TS-012.png |
| TS-013 | Sort product names from A–Z. | Products are displayed in alphabetical ascending order. | The brief | Manual | Products are displayed in alphabetical ascending order. | Pass | TS-013.png |
| TS-014 | Sort product names from Z–A. | Products are displayed in alphabetical descending order. | The brief | Manual | Products are displayed in alphabetical descending order. | Pass | TS-014.png |
| TS-015 | Sort products where two or more products have the same price. | Products with equal prices are displayed without being excluded or incorrectly reordered. | Tester assumption – pending Product Owner confirmation | Manual | Products with equal prices are displayed without being excluded and are correctly ordered. | Pass | TS-015.png |
| TS-016 | Browse the catalogue containing an out-of-stock product. | The out-of-stock product appears in the catalogue. | Assumption – awaiting Product Owner confirmation | Manual | The out-of-stock product appears in the catalogue. | Pass | TS-016.png |
| TS-017 | Select a category and inspect the displayed products. | No products unrelated to the selected category are displayed. | Assumption| Manual | Some displayed products are not related to the selected category. | Fail | TS-017.png |
| TS-018 | Select a category containing no products. | A clear message is displayed when a category has no products. | Product Owner answer | Manual | No products are displayed, and a clear message appears. | Pass | TS-018.png |
| TS-019 | Clear the selected category filter. | Products from all categories are displayed. | Product Owner answer | Manual | Products from all categories are displayed. | Pass | TS-019.png |
| TS-020 | Navigate to page two and change sorting from lowest to highest price. | Products are displayed according to the selected price sorting order. | Assumption – awaiting Product Owner confirmation | Manual | Products are displayed according to the selected price sorting order. | Pass | TS-020.png |
| TS-021 | Navigate to another page and change sorting from A–Z to Z–A. | Products are displayed according to the selected alphabetical sorting order. | Assumption – awaiting Product Owner confirmation | Manual | Products are displayed according to the selected alphabetical sorting order. | Pass | TS-021.png |
| TS-022 | Apply a price range and then search for an existing product. | The displayed products should match the search term and fall within the selected price range. | Product Owner answer | Manual | When a price range below 100 is selected, the minimum price automatically resets to 100 after performing a product search. | Fail | TS-022.png |
| TS-023 | Search for a product and then apply a price range. | Only matching products within the selected price range are displayed. | Product Owner answer | Manual | The displayed products match the search term and selected price range. | Pass | TS-023.png |
| TS-024 | Search using middle characters of a product name. | Products matching the search term are displayed. | Product Owner answer | Manual | No products are displayed. | Fail | TS-024.png |


## 6. Test data and environment

### Test Data

Testing will use the live Toolshop catalogue and API. Since the catalogue changes during the week, test data will be identified dynamically during test execution rather than relying on hard-coded product counts or product IDs.

The following test data will be required:

| Test Data | Purpose |
|---|---|
| Existing product names | Verify searching using the full name of a product. |
| Partial product names | Verify searching using part of a product name. |
| Uppercase and lowercase product names | Verify search behaviour regardless of letter casing. |
| Non-existent product name | Verify how the application handles searches with no matching results. |
| Empty search input | Verify how the application handles an empty search. |
| Existing product categories | Verify filtering products by category. |
| Category with no matching products, if available | Verify how the application handles categories with no results. |
| Products with different prices | Verify price filtering and sorting in ascending and descending order. |
| Minimum and maximum price values | Verify that displayed products fall within the selected price range. |
| Products with equal prices, if available | Verify sorting behaviour when products have the same price. |
| In-stock and out-of-stock products, if available | Verify the display and handling of out-of-stock products. |

### Test Environment

| Environment Component | Details |
|---|---|
| Application | Toolshop – https://practicesoftwaretesting.com/ |
| Environment | Live Toolshop application (used as a stand-in for Release 2.4). |
| API | Live Toolshop API. |
| Browser | Google Chrome. |
| Operating System | Windows. |
| UI Automation | Playwright with TypeScript. |
| API Testing | Playwright API testing with TypeScript. |
| Manual Testing | Browser-based functional testing. |
| Source Code Access | Not available. |
| Test Duration | Three days. |

## 7. Release criteria

System testing will be considered complete when the following conditions have been met:

- SHIP: All high- and medium-priority requirements within scope have been tested, with no unresolved critical- or medium-severity defects.
- SHIP: Test results are documented, and all identified defects are recorded with supporting evidence.
- SHIP WITH KNOWN RISKS: Remaining defects are documented, business owners are informed, and the associated risks are understood and accepted.
- HOLD: Unresolved critical or medium-severity defects remain without an agreed resolution or risk acceptance.
- HOLD: High- or medium-priority requirements within the agreed scope have not been tested.
- HOLD: Test results are insufficient to determine whether the application meets the agreed requirements.

