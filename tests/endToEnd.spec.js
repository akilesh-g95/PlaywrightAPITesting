//load playwright
import { test, expect } from "@playwright/test"
import { stringFormat } from "../utils/common"
const bookingAPijson = require('../test-data-josn/post_api_dynamic_data.json');
const tokengeneratorapi = require('../test-data-josn/token_generator_data.json')
const patchAPIdata = require ('../test-data-josn/patch_API_data.json')

//create test api request
test('Patch Api Request using dynamic  Json', async ({ request }) => {

  console.log("============POST API=================")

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


    console.log("=============GET API ================")
    //validating json response
    expect(PostApiREsponseBody.booking).toHaveProperty("firstname", "Tester cypress")
    expect(PostApiREsponseBody.booking).toHaveProperty("lastname", "Tester Javasript")

    //validating nested Json response
    expect(PostApiREsponseBody.booking.bookingdates).toHaveProperty("checkin", '2018-01-01')
    expect(PostApiREsponseBody.booking.bookingdates).toHaveProperty("checkout", "2019-01-01")

    //Get API
    const getApiResponse = await request.get(`/booking/${bookingid}`);
    console.log(await getApiResponse.json())

    expect(getApiResponse.status()).toBe(200);
    expect(getApiResponse.ok).toBeTruthy();

    //generate token
   const toeknAPiResponse =  await request.post(`/auth`,
      {
        data : tokengeneratorapi
      }
    )
   const tokenresponsebody =  await toeknAPiResponse.json();
  const tokenno = await tokenresponsebody.token;
  console.log("token number ==",tokenno)

  //put request
  console.log("=============patch API================")


  const patchApiresponse =await request.patch(`/booking/${bookingid}`,
    {
      headers : {
        "Content-Type" : "application/json",
        "Cookie" : `token=${tokenno}`
      },
      data : patchAPIdata
    }
    )

     const patchAPIResponseBody = await patchApiresponse.json()
    console.log(patchAPIResponseBody)

    expect(patchApiresponse.status()).toBe(200)

    console.log("============Delete API================")

   const deleteresponse =  request.delete(`/booking/${bookingid}`,
        {
            headers : {
                  "Content-Type" : "application/json",
                  "Cookie" : `token=${tokenno}`
            }
        }
    )
     expect((await deleteresponse).status()).toEqual(201);
     expect((await deleteresponse).statusText()).toBe('Created')
     console.log("updating API test");

})