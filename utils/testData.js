// Factory function — call createUser() to get a fresh object with a unique email per scenario
function createUser() {
  return {
    name:         'Test User',
    email:        `testuser_${Date.now()}@example.com`,
    password:     'Test@1234',
    firstName:    'Test',
    lastName:     'User',
    company:      'Test Corp',
    address:      '123 Main Street',
    country:      'United States',
    state:        'New York',
    city:         'New York',
    zipCode:      '10001',
    mobileNumber: '0123456789',
  };
}

const cardDetails = {
  nameOnCard:    'Test User',
  cardNumber:    '4111111111111111',
  cvc:           '123',
  expiryMonth:   '12',
  expiryYear:    '2027',
};

module.exports = { createUser, cardDetails };
