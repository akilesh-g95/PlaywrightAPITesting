//load playwright
import { test, expect } from "@playwright/test"
import { stringFormat } from "../utils/common"
const bookingAPijson = require('../test-data-josn/post_api_dynamic_data.json');

//create test api request
test('Get Api Request using dynamic  Json', async ({ request }) => {

    //convert to string by using stringfy and pass the values with index in josn file
    const dynamicRequestBody = stringFormat(JSON.stringify(bookingAPijson), 
    "Tester cypress", "Tester Javasript", "orange");
   
    //create a post request 
    const PostApiREsponse = await request.post(`/booking`, {
        data: JSON.parse(dynamicRequestBody)
    })


    //validation of status code 
    await expect(PostApiREsponse.status()).toBe(200);
    await expect(PostApiREsponse.ok).toBeTruthy();


    const PostApiREsponseBody = await PostApiREsponse.json();
      console.log(PostApiREsponseBody);
    const bookingid = await PostApiREsponseBody.bookingid;


    console.log("=============================")
    //validating json response
    expect(PostApiREsponseBody.booking).toHaveProperty("firstname", "Tester cypress")
    expect(PostApiREsponseBody.booking).toHaveProperty("lastname", "Tester Javasript")

    //validating nested Json response
    expect(PostApiREsponseBody.booking.bookingdates).toHaveProperty("checkin", '2018-01-01')
    expect(PostApiREsponseBody.booking.bookingdates).toHaveProperty("checkout", "2019-01-01")


    const getApiResponse = await request.get(`/booking/`,
      {
        params : {
          "firstname": "Tester cypress"
        }
      }
    );
    console.log(await getApiResponse.json())

    expect(getApiResponse.status()).toBe(200);
    expect(getApiResponse.ok).toBeTruthy();
})