/*POM means you write the actions for a page once (like login, click buttons, fill forms), and then you can reuse them in any test 
whenever needed instead of rewriting the same code again. */

import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto('https://animated-gingersnap-8cf7f2.netlify.app/');
  }

  async login(username: string, password: string) {
    await this.page.fill('input[type="text"]', username);
    await this.page.fill('input[type="password"]', password);
    await this.page.click('button:has-text("Sign in")');
  }
}