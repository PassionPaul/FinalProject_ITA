import { extendWithApiFixtures } from './api.fixture.js';
import { test as authBaseTest } from './auth.fixture.js';

const apiEnabledTest = extendWithApiFixtures(authBaseTest);

export const test = apiEnabledTest;
