import { test, expect } from "@playwright/test";
import { faker } from "@faker-js/faker";
const { DateTime } = require('luxon');

test('Post Api Request', async ({ request }) => {
    const firstname = faker.person.firstName();
    const lastname = faker.person.lastName();
    const totalprice = faker.number.int(1000);

    const checkInDate = DateTime.now().toFormat('yyyy-MM-dd');
    const checkOutDate = DateTime.now().plus({ days: 5 }).toFormat('yyyy-MM-dd');

    const postApiResponse = await request.post('/booking', {
        data: {
            "firstname": firstname,
            "lastname": lastname,
            "totalprice": totalprice,
            "depositpaid": true,
            "bookingdates": {
                "checkin": checkInDate,
                "checkout": checkOutDate
            },
            "additionalneeds": "super bowls"
        }
    });

    expect(postApiResponse.status()).toBe(200);
    expect(postApiResponse.ok()).toBeTruthy();

    const responseBody = await postApiResponse.json();
    console.log(responseBody);

    expect(responseBody.booking).toHaveProperty("firstname", firstname);
    expect(responseBody.booking).toHaveProperty("lastname", lastname);
    expect(responseBody.booking.bookingdates).toHaveProperty("checkin", checkInDate);
    expect(responseBody.booking.bookingdates).toHaveProperty("checkout", checkOutDate);
});
