const { test, expect } = require('@playwright/test');

let authToken;
let bookingId;

test.describe.serial('Restful-Booker API CRUD & Auth Flow', () => {
  test('API_01: Health Check (GET /ping)', async ({ request }) => {
    const response = await request.get('/ping');
    expect(response.status()).toBe(201);
  });

  test('API_02: Create Auth Token (POST /auth)', async ({ request }) => {
    const response = await request.post('/auth', {
      data: {
        username: 'admin',
        password: 'password123',
      },
    });
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.token).toBeTruthy();
    authToken = body.token;
  });

  test('API_03: Create Booking (POST /booking)', async ({ request }) => {
    const response = await request.post('/booking', {
      data: {
        firstname: 'Aryan',
        lastname: 'Patel',
        totalprice: 1500,
        depositpaid: true,
        bookingdates: {
          checkin: '2026-12-29',
          checkout: '2027-01-02',
        },
        additionalneeds: 'Breakfast',
      },
    });
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.bookingid).toBeTruthy();
    expect(body.booking.firstname).toBe('Aryan');
    bookingId = body.bookingid;
  });

  test('API_04: Get Created Booking (GET /booking/:id)', async ({ request }) => {
    const response = await request.get(`/booking/${bookingId}`);
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.firstname).toBe('Aryan');
    expect(body.lastname).toBe('Patel');
    expect(body.totalprice).toBe(1500);
  });

  test('API_05: Update Booking - Full (PUT /booking/:id)', async ({ request }) => {
    const response = await request.put(`/booking/${bookingId}`, {
      headers: {
        Cookie: `token=${authToken}`,
      },
      data: {
        firstname: 'Aryan',
        lastname: 'Patel',
        totalprice: 2000,
        depositpaid: true,
        bookingdates: {
          checkin: '2026-12-29',
          checkout: '2027-01-05',
        },
        additionalneeds: 'Lunch & Dinner',
      },
    });
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.totalprice).toBe(2000);
    expect(body.additionalneeds).toBe('Lunch & Dinner');
  });

  test('API_06: Partial Update Booking (PATCH /booking/:id)', async ({ request }) => {
    const response = await request.patch(`/booking/${bookingId}`, {
      headers: {
        Cookie: `token=${authToken}`,
      },
      data: {
        firstname: 'Aryan QA',
      },
    });
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.firstname).toBe('Aryan QA');
  });

  test('API_07: Negative - Delete without Auth returns 403', async ({ request }) => {
    const response = await request.delete(`/booking/${bookingId}`);
    expect(response.status()).toBe(403);
  });

  test('API_08: Delete Booking with Auth (DELETE /booking/:id)', async ({ request }) => {
    const response = await request.delete(`/booking/${bookingId}`, {
      headers: {
        Cookie: `token=${authToken}`,
      },
    });
    expect(response.status()).toBe(201);
  });

  test('API_09: Negative - Get Deleted Booking returns 404', async ({ request }) => {
    const response = await request.get(`/booking/${bookingId}`);
    expect(response.status()).toBe(404);
  });
});