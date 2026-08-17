import { createTestEmail } from '../../helpers/email-generation.helper.js';
import { createUniqueId } from '../../helpers/unique-id.helper.js';

export function createUserData() {
  const uniqueId = createUniqueId();

  return {
    name: 'API Test User',
    email: createTestEmail('api-test', uniqueId),
    password: 'ApiTest123!',
    title: 'Mr',
    birth_date: '10',
    birth_month: '8',
    birth_year: '1990',
    firstname: 'API',
    lastname: 'Tester',
    company: 'Test Company',
    address1: '1 Test Street',
    address2: 'Test District',
    country: 'India',
    zipcode: '110001',
    state: 'Delhi',
    city: 'New Delhi',
    mobile_number: '9999999999'
  };
}
