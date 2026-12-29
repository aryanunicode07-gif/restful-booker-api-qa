class BookingClient {
  constructor(request) {
    this.request = request;
    this.token = null;
  }

  async authenticate(username = 'admin', password = 'password123') {
    const res = await this.request.post('/auth', {
      data: { username, password },
    });
    const body = await res.json();
    this.token = body.token || null;
    return { res, body };
  }

  authHeaders(customToken = this.token) {
    return customToken ? { Cookie: `token=${customToken}` } : {};
  }

  createBooking(data) {
    return this.request.post('/booking', { data });
  }

  getBooking(id) {
    return this.request.get(`/booking/${id}`);
  }

  updateBooking(id, data, token = this.token) {
    return this.request.put(`/booking/${id}`, {
      headers: this.authHeaders(token),
      data,
    });
  }

  deleteBooking(id, token = this.token) {
    return this.request.delete(`/booking/${id}`, {
      headers: this.authHeaders(token),
    });
  }
}

module.exports = { BookingClient };