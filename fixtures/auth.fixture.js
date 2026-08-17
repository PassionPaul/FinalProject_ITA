import { LoginFormComponent } from '../components/login-form.component.js';
import { SignupFormComponent } from '../components/signup-form.component.js';
import { SignupLoginPage } from '../pages/index.js';
import { test as baseTest } from './base.fixture.js';

export const test = baseTest.extend({
  signupLoginPage: async ({ page }, use) => {
    await use(new SignupLoginPage(page));
  },

  loginFormComponent: async ({ page }, use) => {
    await use(new LoginFormComponent(page));
  },

  signupFormComponent: async ({ page }, use) => {
    await use(new SignupFormComponent(page));
  },

  openAuthPage: async (
    {
      headerComponent,
      signupLoginPage,
      loginFormComponent,
      signupFormComponent
    },
    use
  ) => {
    await use(async () => {
      await headerComponent.navigateToAuthPage();
      await signupLoginPage.expectAuthPageOpened();
      await loginFormComponent.expectLoginFormVisible();
      await signupFormComponent.expectSignupFormVisible();
    });
  }
});
