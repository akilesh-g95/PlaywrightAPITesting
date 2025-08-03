//load playwright
import { test, expect } from "@playwright/test"

//create test api request
test('Post Api Request', async ({ request }) => {

    //create a post request 
    const PostApiREsponse = await request.post(`/booking`, {
        data: {
            "firstname": "Testing Playwright ",
            "lastname": "Testers Api Testing}",
            "totalprice": 1000,
            "depositpaid": true,
            "bookingdates": {
                "checkin": "2018-01-01",
                "checkout": "2019-01-01"
            },
            "additionalneeds": "super bowls"
        }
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