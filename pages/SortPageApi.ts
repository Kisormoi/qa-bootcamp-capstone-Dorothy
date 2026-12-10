import { APIRequestContext } from "@playwright/test";

export class SortPageApi {
    constructor(private request: APIRequestContext){}

    async getProductsSortedByAscendingOrderPrice() {
        return await this.request.get('/products', {
            params: {
                sort: 'price, asc'
            }
        });
    }
}