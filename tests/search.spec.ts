import {test, expect } from '@playwright/test';
import { SearchPage } from '../pages/SearchPage';

test('Scenario 1: Search using the full name of an existing product', async ({ page }) => {
    const searchPage = new SearchPage(page);

    // open the application using the configured base URL
    await page.goto('/');

    // find an existing product
    await expect(searchPage.productNames.first()).toBeVisible();

     // Retrieve product names and take the first product nemw and remove spaces
    const productNames = await searchPage.getProductNames();
    const productName = productNames[0].trim();

    // checks that the captured name is not empty
    expect(productName).not.toBe('');

    // search using the full product name
    await searchPage.searchForProduct(productName);

    //verify that atleast a product is displayed
    expect(await searchPage.productNames.count()).toBeGreaterThan(0);

    // confirm that displayed product matches the search term
    await expect(searchPage.productNames.first()).toHaveText(productName);
});
