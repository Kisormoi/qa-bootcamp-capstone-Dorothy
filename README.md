# QA Bootcamp Capstone - Dorothy

# Toolshop Release 2.4 – QA Capstone

## Project Overview

This project tests the product search, filtering and sorting functionality of Toolshop Release 2.4.

Testing covers product search, category filtering, price filtering, sorting and interactions between search and filters.

The live Toolshop application was used as a stand-in for Release 2.4 because the release source code was not available.

- **Application:** https://practicesoftwaretesting.com/
- **API:** https://api.practicesoftwaretesting.com/

## Technologies
- TypeScript
- Playwright (UI testing)
- Postman (API testing)
- The Toolshop REST API

There are no tests in this repo. You will write them during the week.

## Prerequisites

Install these before you start:

- [Node.js](https://nodejs.org/) (the current LTS version)
- [Git](https://git-scm.com/)
- [VS Code](https://code.visualstudio.com/)

## Setup

Run these steps in order from a terminal.

1. Clone the repo and open the folder:

   ```bash
   git clone <https://github.com/Kisormoi/qa-bootcamp-capstone-Dorothy>
   cd qa-bootcamp-capstone-Dorothy
   ```

2. Install the dependencies:

   ```bash
   npm install
   ```

3. Install the Chromium browser for Playwright:

   ```bash
   npx playwright install chromium
   ```

4. Copy `.env.example` to `.env`:

   ```bash
   cp .env.example .env
   ```

  The .env file contains:

  - TOOLSHOP_URL: Toolshop website URL.

  - TOOLSHOP_API_URL: Toolshop API URL.

Only change these values if required.

Important: Never commit .env to Git. It is listed in .gitignore to protect your local configuration and secrets.

5. Check the setup

   ```bash
   npm run check
   ```

   This sends a GET request to the Toolshop API's `/products` endpoint (no login needed). If everything is set up correctly, it prints your Node version, the HTTP status (200), the number of products, and a last line that says `PASS`.

> **Warning:** never commit `.env`. It is where your own settings and, later in the course, your secrets (keys, tokens, passwords) live. It is listed in `.gitignore` so Git ignores it. Do not remove it from there.

## Folders

| Folder     | What it is for |
|------------|----------------|
| `tests/`   | Your Playwright tests. It is empty for now; you will add tests during the week. |
| `scripts/` | Helper scripts. `check.ts` checks your setup and is run by `npm run check`. |

## Scripts

- `npm run check`: checks your `.env` and that you can reach the Toolshop API.
- `npm test`: runs the Playwright tests in `tests/`.

**6. Run the API check and Playwright tests**

```powershell
npm run check; npx playwright test
```

## Automated Tests

Six Playwright automated tests cover:

| Test ID | Scenario |
|---|---|
| TS-001 | Search using the full name of an existing product. |
| TS-002 | Search using part of an existing product name. |
| TS-003 | Search using a lowercase product name. |
| TS-004 | Search using an uppercase product name. |
| TS-005 | Search using a product name that does not exist. |
| TS-006 | Sort products by price from lowest to highest. |

The tests use TypeScript and Playwright to verify repeatable product search and sorting behaviour.

## Manual Testing

Manual testing covers scenarios not included in the six automated tests:

- Empty search input and no-results behaviour.
- Category filtering, selecting categories with no products and clearing filters.
- Valid and invalid price ranges, including minimum and maximum price boundaries.
- Filtering where no products match the selected price range.
- Sorting products by price from highest to lowest.
- Sorting product names alphabetically (A–Z and Z–A).
- Sorting products with equal prices.
- Changing sorting while viewing another results page.
- Out-of-stock product visibility.
- Applying price filters before and after searching.

## Known Defects

Three defects were identified during testing:

| Test ID | Defect | Actual Behaviour |
|---|---|---|
| TS-017 | Category filtering | Some displayed products do not belong to the selected category. |
| TS-022 | Search and price filter interaction | The minimum price resets to 100 after performing a search. |
| TS-024 | Middle-character product search | Searching using characters from the middle of a product name returns no results. |

All three defects were assessed as Medium severity. Their impact, evidence and workarounds are documented in `docs/defects.md`.

## Test Results and Release Recommendation

- **Total scenarios:** 24
- **Passed:** 21
- **Failed:** 3

**Release recommendation: Ship with Known Risks.**

This recommendation is conditional on the Product Owner reviewing the test evidence, formally accepting the three known risks and agreeing on follow-up actions.

## Project Documentation

- [Test Plan](docs/test-plan.md)
- [Defect Reports](docs/defects.md)
- [Release Recommendation](docs/release-recommendation.md)
- [AI Log](docs/ai-log.md)

## CI

GitHub Actions runs the project checks and Playwright tests on pushes and pull requests to the main branch. The HTML test report is uploaded as a workflow artifact when generated.