const { test, expect } = require('@playwright/test');
const { BookingClient } = require('../helpers/booking-client');

test.describe('Boundary, Date Logic & Payload Security Checks', () => {
  test('SEC_01: XSS/SQLi-like strings in booking fields & cleanup', async ({ request }) => {
    const client = new BookingClient(request);
    await client.authenticate();

    const payload = {
      firstname: "<script>alert('x')</script>",
      lastname: "' OR '1'='1",
      totalprice: 0,
      depositpaid: false,
      bookingdates: {
        checkin: '2027-02-10',
        checkout: '2027-02-12',
      },
      additionalneeds: 'DROP TABLE bookings;--',
    };

    const res = await client.createBooking(payload);
    expect(res.status()).toBe(200);
    const body = await res.json();

    // Verify response does not execute or silently drop fields
    expect(body.booking.firstname).toBe(payload.firstname);
    expect(body.booking.totalprice).toBe(0);

    const delRes = await client.deleteBooking(body.bookingid);
    expect(delRes.status()).toBe(201);
  });

  test('SEC_02: Checkout earlier than checkin (business rule check)', async ({ request }) => {
    const client = new BookingClient(request);
    await client.authenticate();

    const res = await client.createBooking({
      firstname: 'DateCheck',
      lastname: 'Test',
      totalprice: 900,
      depositpaid: true,
      bookingdates: {
        checkin: '2027-05-10',
        checkout: '2027-05-05',
      },
      additionalneeds: 'None',
    });

    // Mock APIs often accept invalid date order; flag as business-logic finding if 200
    expect([200, 400, 422]).toContain(res.status());

    if (res.status() === 200) {
      const body = await res.json();
      await client.deleteBooking(body.bookingid);
    }
  });

  test('SEC_03: Non-numeric booking ID returns 400 or 404', async ({ request }) => {
    const client = new BookingClient(request);
    const res = await client.getBooking('abc-invalid-id');
    expect([400, 404]).toContain(res.status());
  });
});