//load playwright
import { test, expect } from "@playwright/test"
const bookingAPijson = require('../test-data-josn/postApidata.json')
//create test api request
test('Post Api Request using Json', async ({ request }) => {

    //create a post request 
    const PostApiREsponse = await request.post(`/booking`, {
        data: bookingAPijson
    })


    //validation of status code 
    await expect(PostApiREsponse.status()).toBe(200);
    await expect(PostApiREsponse.ok).toBeTruthy();


    const PostApiREsponseBody = await PostApiREsponse.json();
    console.log(PostApiREsponseBody);

    //validating json response
    expect(PostApiREsponseBody.booking).toHaveProperty("firstname", "Testing Playwright")
    expect(PostApiREsponseBody.booking).toHaveProperty("lastname", "Testers Api Testing}")

    //validating nested Json response
    expect(PostApiREsponseBody.booking.bookingdates).toHaveProperty("checkin", '2018-01-01')
    expect(PostApiREsponseBody.booking.bookingdates).toHaveProperty("checkout", "2019-01-01")

})