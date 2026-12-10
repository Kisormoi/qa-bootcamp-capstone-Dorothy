import {test, expect } from '@playwright/test';
import { SearchPage } from '../pages/SearchPage';

test('TS-001: Search using the full name of an existing product', async ({ page }) => {
    const searchPage = new SearchPage(page);

    // open the application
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
    await expect(searchPage.productNames.first()).toHaveText(productName!);
});

test('TS-002: Search using part of an existing product name.', async ({ page }) => {
    const searchPage = new SearchPage(page);

    // open the application
    await page.goto('/');

    // find an existing product
    await expect(searchPage.productNames.first()).toBeVisible();

     // Retrieve product names and take the first product name and remove spaces
    const productNames = await searchPage.getProductNames();

    // Get the first retrieved product
    const productName = productNames[0].trim();

    //Select first 3 characters of the retrieved product
    const searchTerm = productName.substring(0, 3);

    // checks that the captured name is not empty
    expect(productName).not.toBe('');

    // search using the first 3 characters
    await searchPage.searchForProduct(searchTerm);

    //verify that atleast a product is displayed
    expect(await searchPage.productNames.count()).toBeGreaterThan(0);

    // confirm that displayed product matches the search term
    await expect(searchPage.productNames.first()).toContainText(searchTerm);
});

test('TS-003: Search using a lowercase product name.', async ({ page }) => {
    const searchPage = new SearchPage(page);

    // Open the application
    await page.goto('/');

    // Find an existing product
    await expect(searchPage.productNames.first()).toBeVisible();

    // Retrieve product names
    const productNames = await searchPage.getProductNames();

    // Get the first retrieved product
    const productName = productNames[0].trim();

    // Convert the product name to lowercase
    const searchTerm = productName.toLowerCase();

    // Check that the product name is not empty
    expect(productName).not.toBe('');

    // Search using the lowercase product name
    await searchPage.searchForProduct(searchTerm);

    //verify that atleast a product is displayed
    expect(await searchPage.productNames.count()).toBeGreaterThan(0);

    // Confirm that the displayed product matches the search term
    await expect(searchPage.productNames.first()).toContainText(productName);
});

test('TS-004: Search using uppercase product name.', async ({ page }) => {
    const searchPage = new SearchPage(page);

    // Open the application
    await page.goto('/');

    // Find an existing product
    await expect(searchPage.productNames.first()).toBeVisible();

    // Retrieve product names
    const productNames = await searchPage.getProductNames();

    // Get the first retrieved product
    const productName = productNames[0].trim();

    // Convert the product name to uppercase
    const searchTerm = productName.toUpperCase();

    // Check that the product name is not empty
    expect(productName).not.toBe('');

    // Search using the lowercase product name
    await searchPage.searchForProduct(searchTerm);

    //verify that atleast a product is displayed
    expect(await searchPage.productNames.count()).toBeGreaterThan(0);

    // Confirm that the displayed product matches the search term
    await expect(searchPage.productNames.first()).toContainText(productName);
});

test('TS-005: Search using a product name that does not exist.', async ({ page }) => {
    const searchPage = new SearchPage(page);

    // Open the application
    await page.goto('/');

    // Find an existing product
    await expect(searchPage.productNames.first()).toBeVisible();
    const productNames = await searchPage.getProductNames();
    
    //get the first retrieved product
    const productName = productNames[0].trim();

    // generate a search term that does not match an existing product
    const searchTerm = `${productName} NonExistingProduct`;
    
    // search using the generated product name
    await searchPage.searchForProduct(searchTerm);

    // verify that no products are displayed
    await expect(searchPage.productNames).toHaveCount(0);

});

   