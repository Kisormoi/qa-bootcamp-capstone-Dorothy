import {Page, Locator } from '@playwright/test';

export class SearchPage{

       readonly searchInput: Locator;
       readonly productNames: Locator;

       //recieve browser page
       constructor(readonly page: Page) {
           

           //locators
           this.searchInput = page.getByPlaceholder('Search');
           this.productNames = page.locator('[data-test="product-name"]');

       }

       //search action
       async searchForProduct(productName: string) {
           await this.searchInput.fill(productName);
           await this.searchInput.press('Enter');
       }
    async getProductNames(): Promise<string[]> {
        return await this.productNames.allTextContents();
    }
    

}