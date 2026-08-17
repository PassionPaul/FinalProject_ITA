import { extendWithApiFixtures } from './api.fixture.js';
import { test as uiBaseTest } from './product.fixture.js';

const apiEnabledTest = extendWithApiFixtures(uiBaseTest);

export const test = apiEnabledTest;
