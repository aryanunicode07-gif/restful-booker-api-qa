const { test, expect } = require('@playwright/test');

test.describe('Restful-Booker Contract, SLA & Negative Tests', () => {
  test('CONTRACT_01: Verify response headers, SLA (<2000ms) & booking list schema', async ({ request }) => {
    const startTime = Date.now();
    const response = await request.get('/booking');
    const duration = Date.now() - startTime;

    // 1. Status & SLA check
    expect(response.status()).toBe(200);
    expect(duration).toBeLessThan(2000);

    // 2. Header validation
    expect(response.headers()['content-type']).toContain('application/json');

    // 3. Schema / Contract check
    const body = await response.json();
    expect(Array.isArray(body)).toBeTruthy();
    expect(body.length).toBeGreaterThan(0);

    // Check first item shape
    expect(body[0]).toHaveProperty('bookingid');
    expect(typeof body[0].bookingid).toBe('number');
  });

  test('CONTRACT_02: Create booking returns exact schema & data types', async ({ request }) => {
    const payload = {
      firstname: 'Aryan',
      lastname: 'Patel',
      totalprice: 1200,
      depositpaid: true,
      bookingdates: {
        checkin: '2026-12-29',
        checkout: '2027-01-03',
      },
      additionalneeds: 'WiFi',
    };

    const response = await request.post('/booking', { data: payload });
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(typeof body.bookingid).toBe('number');
    expect(typeof body.booking.firstname).toBe('string');
    expect(typeof body.booking.lastname).toBe('string');
    expect(typeof body.booking.totalprice).toBe('number');
    expect(typeof body.booking.depositpaid).toBe('boolean');
    expect(body.booking.bookingdates).toMatchObject(payload.bookingdates);
    expect(body.booking.bookingdates.checkin).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(body.booking.bookingdates.checkout).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  test('NEG_01: Invalid credentials should not return a token', async ({ request }) => {
    const response = await request.post('/auth', {
      data: {
        username: 'wrong_user',
        password: 'wrong_password',
      },
    });
    expect(response.status()).toBe(200); // Known quirk in Restful-Booker API
    const body = await response.json();
    expect(body.token).toBeUndefined();
    expect(body.reason).toBe('Bad credentials');
  });

  test('NEG_02: Update booking with fake/invalid token returns 403', async ({ request }) => {
    const response = await request.put('/booking/1', {
      headers: {
        Cookie: 'token=invalid_fake_token_123',
      },
      data: {
        firstname: 'Test',
        lastname: 'User',
        totalprice: 500,
        depositpaid: false,
        bookingdates: {
          checkin: '2026-12-29',
          checkout: '2026-12-30',
        },
      },
    });
    expect(response.status()).toBe(403);
  });

  test('NEG_03: Missing required fields returns 500 (API validation bug check)', async ({ request }) => {
    const response = await request.post('/booking', {
      data: {
        firstname: 'OnlyFirstName',
      },
    });
    // Restful-Booker returns 500 instead of 400 Bad Request for missing fields
    expect(response.status()).toBeGreaterThanOrEqual(400);
  });

  test('NEG_04: Non-existent booking ID returns 404', async ({ request }) => {
    const response = await request.get('/booking/99999999');
    expect(response.status()).toBe(404);
  });
});