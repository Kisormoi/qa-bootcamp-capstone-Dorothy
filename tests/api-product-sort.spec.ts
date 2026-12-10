import {test, expect} from '@playwright/test';
import {SortPageApi} from '../pages/SortPageApi';

test.use({
    baseURL: process.env.TOOLSHOP_API_URL
});

test('Scenario 6: Sort products by price from lowest to highest', async({request}) => {

     const sortPageApi = new SortPageApi(request);

     // request product sorted in ascending order
     const response = await sortPageApi.getProductsSortedByAscendingOrderPrice()

     //verify that request was successful
     expect(response.status()).toBe(200);

     //Read response body
     const responseBody = await response.json() as {data: Array<{price: number}>;};

     //check products are returned
     expect(responseBody.data.length).toBeGreaterThan(0);

     //extract product prices
     const prices = responseBody.data.map(product => product.price);

     //check that all prices are numbers
     for (const price of prices) {
         expect(typeof price).toBe('number');
     }

    //check prices are in ascending order
    for( let i=1; i < prices.length; i++){
       expect(prices[i]).toBeGreaterThanOrEqual(prices[i - 1]);
    }
  
});