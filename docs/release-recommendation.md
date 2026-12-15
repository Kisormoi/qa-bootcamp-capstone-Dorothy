# Release Recommendation – Toolshop Release 2.4

## Recommendation

I recommend **Ship with Known Risks** because all planned tests, including automated UI and API tests, were completed. The test execution results recorded **21 passed and 3 failed scenarios**.

Three issues were identified:

1. **TS-017 – Category filtering:** Some products displayed were not related to the selected category.
2. **TS-022 – Search and price filter interaction:** The minimum price resets to 100 after performing a product search.
3. **TS-024 – Middle-character search:** Searching using characters from the middle of a product name returns no results.

The three issues were assessed as Medium severity based on their impact on shoppers. Available workarounds and their impact are documented in the respective defect reports: Defect-001, Defect-002 and Defect-003 in the [defects.md](https://github.com/Kisormoi/qa-bootcamp-capstone-Dorothy/blob/main/docs/defects.md) file.

Based on the release criteria documented in the  [test-plan.md](https://github.com/Kisormoi/qa-bootcamp-capstone-Dorothy/blob/main/docs/test-plan.md) test plan, I recommend proceeding with the release only after the Product Owner has reviewed the test evidence, formally accepted the three known risks and agreed on their follow-up.

**Testing limitation**
This recommendation is based on testing the live Toolshop site as a stand-in for Release 2.4. It assumes the live site behaves the same way as the release being delivered.

## What I tested

Testing was based on the Toolshop Release 2.4 capstone brief. I expanded the requirements using the Product Owner's answers and added exploratory scenarios based on tester assumptions to cover additional user behaviours.

The test scenarios are documented in the [test-plan.md](https://github.com/Kisormoi/qa-bootcamp-capstone-Dorothy/blob/main/docs/test-plan.md) file.

| Feature | Tests performed | Why |
|---|---|---|
| Product search | Full-name and partial-name searches; uppercase and lowercase searches; invalid, empty and middle-character searches. | To confirm shoppers can find products using different search terms. |
| Category filtering | Selecting a category; categories with no products; clearing the category filter. | To confirm only relevant products are displayed and filters can be cleared. |
| Price filtering | Valid and invalid price ranges; price boundaries; ranges with no results. | To confirm products fall within the selected price range. |
| Product sorting | Ascending and descending price order; alphabetical A–Z and Z–A; equal prices and sorting across pages. | To confirm products are displayed in the correct order. |
| Out-of-stock products | Checked whether out-of-stock products appear in the catalogue. | To understand how product availability is displayed to shoppers. |
| Search and filter interaction | Tested applying price filtering before searching and searching before applying price filtering. | To confirm combined features work together. |

Testing included both manual and automated UI and API tests. The results were **21 passed and 3 failed**.

## What I found

I recorded three failed scenarios. The corresponding screenshots, test scenarios and defect reports are available as evidence in the [defects.md](https://github.com/Kisormoi/qa-bootcamp-capstone-Dorothy/blob/main/docs/defects.md) file.

- **TS-017 – Category filtering:** Category filtering displays unrelated products.
  - Screenshot: `TS-017.png`
  - Test scenario: `TS-017`
  - Defect report: `Defect-001`

- **TS-022 – Search and price filter interaction:** The minimum price resets to 100 after searching.
  - Screenshot: `TS-022.png`
  - Test scenario: `TS-022`
  - Defect report: `Defect-002`

- **TS-024 – Middle-character search:** Searching using middle characters of a product name returns no results.
  - Screenshot: `TS-024.png`
  - Test scenario: `TS-024`
  - Defect report: `Defect-003`

## What I didn't test

The testing focused on the Release 2.4 product search, filtering and sorting requirements. The following areas were outside the scope of this testing:

- Shopping cart functionality.
- Checkout and payment processing.
- User registration, login and password reset.
- Performance under heavy traffic.

## What I would do next

- Review the three defects with the developers and Product Owner to agree on their priority and next steps.
- Work with developers to investigate the root causes and implement fixes.
- Perform regression testing.
- Review outstanding risks with the Product Owner before making a new release recommendation
- Retest the affected scenarios once fixes are available.
- Perform regression testing to check that the fixes have not affected existing search, filtering and sorting functionality.
- Update the defect reports with retest results and close defects only when the fixes pass verification.
-Review any remaining risks with the Product Owner and obtain confirmation that they are accepted before release.