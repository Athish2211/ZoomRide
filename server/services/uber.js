export const uberService = {
  async getFareEstimate(pickup, destination) {
    if (process.env.MOCK_UBER === 'true') {
      return { cost: 30.50, currency: 'USD' };
    }
    // Real logic
    return { cost: 0, currency: 'USD' };
  },
  async bookRide(pickup, destination) {
    if (process.env.MOCK_UBER === 'true') {
      return { tripId: 'mock_trip_' + Date.now(), status: 'confirmed' };
    }
    return { tripId: '', status: '' };
  }
};
