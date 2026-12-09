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
 1. Search is case insensitive searching for “PLIERS”, “pliers”,”PLIerS” should return the same results
 2. Entering part of product name such as “Pl” should return matching products.
 3. Available price range should reflect the products returned by the search
 4. Changing the sorting order result should return to the first page to avoid displaying results in wrong page.
 5. Every product is assigned to atleast one category
 6. When products do not match the search a clear message should be displayed informing shoppers no products were found
 7. Search should return products whenever the search term appears anywhere within the product name, including in the middle of a word
 8. Out-of-stock products remain visible in search and filtered results, with their availability status clearly indicated.
 9. The system prevents shoppers from applying a price range where the minimum price exceeds the maximum price and provide a clear validation message.
 10. The minimum and maximum prices are inclusive in price range filter
 11. search and price filters are applied together, the displayed products  satisfy both criteria

## 4. Risks

The following table lists the identified risks, their likelihood and impact, why they matter to shoppers and the test ideas I will use to investigate them.

| **Risk** | **Likelihood** | **Impact** | **Why** | **A Test Idea** |
|---|---|---|---|---|
| Search returns incorrect products that are not related to the search term. | Medium | High | Shoppers may fail to find the products they want, resulting in lost sales for the business and a poor shopping experience. | Search for an existing product and verify that the returned product names are relevant to the search term. |
| Sorting displays products in the wrong order. | Medium | High | Shoppers may find it difficult to identify the cheapest or most expensive products. | Sort products by price in ascending and descending order, then verify that they are displayed in the correct price order. |
| Price filters return products outside the selected price range. | Medium | High | Shoppers may see products that do not match their budget and may become discouraged from making a purchase. | Select a price range and verify that all displayed products fall within the selected range. |
| Out-of-stock products appear without being clearly identified. | Medium | High | Shoppers may try to purchase unavailable products, leading to frustration and potential lost sales for the business. | Search for or filter products and check whether out-of-stock items are clearly identified. |
| Products are not categorised or are assigned to incorrect categories. | Medium | Medium | Shoppers may fail to find products when browsing by category, reducing product visibility. | Check that products are assigned to the correct categories and identify any products that have no category. |
| The price range updates incorrectly when a shopper performs a search. | Medium | Medium | An incorrectly updated price range may confuse shoppers and interfere with their ability to filter the search results. | Search for a product and observe whether the price range updates correctly to reflect the search results, if this is the expected behaviour. |
| Searching with uppercase or lowercase letters produces inconsistent results. | Medium | Medium | Shoppers may fail to find products because of how they enter the search term. | Search for the same product using uppercase, lowercase and mixed-case letters, then compare the results. |
| Searching for a product that does not exist displays an unclear response. | Medium | Low | Shoppers may not understand why no products are displayed or what they should do next. | Search for a product name that does not exist and verify that a clear no-results message appears. |

## 5. Scenarios

The following scenarios will be used to verify product search, price filtering, sorting, out-of-stock products, category filtering and interactions between filters.

| No. | **Scenario** | **Expected Result** | **Expected Result Source** |
|---:|---|---|---|
| 1 | Search using the full name of an existing product. | The matching product should be displayed. | The brief |
| 2 | Search using part of an existing product name. | Products matching the partial search term are displayed. | Assumption – to confirm with Product Owner |
| 3 | Search using a lowercase product name. | Matching products are displayed regardless of letter casing. | Assumption – to confirm with Product Owner |
| 4 | Search using an uppercase product name. | Matching products are displayed regardless of letter casing. | Assumption – to confirm with Product Owner |
| 5 | Search using a product name that does not exist. | No products should be displayed. | Assumption – to confirm with Product Owner |
| 6 | Search using an empty search field. | The application handles the empty search without displaying errors. | Assumption – to confirm with Product Owner |
| 7 | Filter products using a valid minimum and maximum price. | Only products within the selected price range are displayed. | The brief |
| 8 | Set a minimum price higher than the maximum price. | The application prevents the invalid range or displays a clear error message. | Assumption – to confirm with Product Owner |
| 9 | Filter using a price range where no products exist. | No products are displayed, and the application handles the empty result correctly. | Assumption – to confirm with Product Owner |
| 10 | Set the maximum price to the lowest available product price. | Products within the selected price range are displayed. | Assumption – to confirm with Product Owner |
| 11 | Sort products by price from lowest to highest. | Products are displayed in ascending order of price. | The brief |
| 12 | Sort products by price from highest to lowest. | Products are displayed in descending order of price. | The brief |
| 13 | Sort product names from A–Z. | Products are displayed in alphabetical ascending order. | The brief |
| 14 | Sort product names from Z–A. | Products are displayed in alphabetical descending order. | The brief |
| 15 | Sort products where two or more products have the same price. | Products with equal prices are displayed without being excluded or incorrectly reordered. | Assumption – to confirm with Product Owner |
| 16 | Browse the catalogue containing an out-of-stock product. | The out-of-stock product appears in the catalogue. | Assumption – to confirm with Product Owner |
| 17 | Select a category and inspect the displayed products. | No products unrelated to the selected category are displayed. | The brief |
| 18 | Select a category containing no products. | No products are displayed, and the application handles the selection correctly. | Assumption – to confirm with Product Owner |
| 19 | Clear the selected category filter. | Products from all categories are displayed. | Assumption – to confirm with Product Owner |
| 20 | Navigate to page two and change sorting from lowest to highest price. | Products are displayed according to the selected price sorting order. | Assumption – to confirm with Product Owner |
| 21 | Navigate to another page and change sorting from A–Z to Z–A. | Products are displayed according to the selected alphabetical sorting order. | Assumption – to confirm with Product Owner |
| 22 | Apply a price range and then search for an existing product. | Only products matching the search term and falling within the selected price range are displayed. | Assumption – to confirm with Product Owner |
| 23 | Search for a product and then apply a price range. | Only matching products within the selected price range are displayed. | Assumption – to confirm with Product Owner |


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
<<<<<<< HEAD
- HOLD: Test results are insufficient to determine whether the application meets the agreed requirements.
=======
- HOLD: Test results are insufficient to determine whether the application meets the agreed requirements.
>>>>>>> c9f85b9 (Add Playwright GitHub Actions workflow)
