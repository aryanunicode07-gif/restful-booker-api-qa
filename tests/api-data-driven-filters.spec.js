const { test, expect } = require('@playwright/test');
const bookings = require('../test-data/bookings.json');

test.describe('Data-Driven Booking Lifecycle & Query Filters', () => {
  let token;

  test.beforeAll(async ({ request }) => {
    const authRes = await request.post('/auth', {
      data: { username: 'admin', password: 'password123' },
    });
    expect(authRes.status()).toBe(200);
    const authBody = await authRes.json();
    token = authBody.token;
    expect(token).toBeTruthy();
  });

  for (const item of bookings) {
    test(`DDT: Create, filter, verify & cleanup for ${item.firstname} ${item.lastname}`, async ({ request }) => {
      // 1. Create
      const createRes = await request.post('/booking', { data: item });
      expect(createRes.status()).toBe(200);
      const created = await createRes.json();
      const id = created.bookingid;
      expect(id).toBeTruthy();

      // 2. Filter by firstname & lastname (query params check)
      const filterRes = await request.get('/booking', {
        params: {
          firstname: item.firstname,
          lastname: item.lastname,
        },
      });
      expect(filterRes.status()).toBe(200);
      const matchedIds = await filterRes.json();
      expect(matchedIds.some((row) => row.bookingid === id)).toBeTruthy();

      // 3. Cleanup (DELETE with auth token)
      const delRes = await request.delete(`/booking/${id}`, {
        headers: { Cookie: `token=${token}` },
      });
      expect(delRes.status()).toBe(201);
    });
  }
});