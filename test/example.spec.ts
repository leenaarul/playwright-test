import { test, expect } from '@playwright/test';
/*You are bringing Playwright tools:
test → to create a test
expect → to check results*/

test('open page', async ({ page }) => {
    /*I am creating a test called open page”
async → steps will run one by one
page → a fresh browser tab*/
  await page.goto('https://animated-gingersnap-8cf7f2.netlify.app/');
  /*Open this URL in browser*/
  await expect(page).toHaveTitle(/Vite/);
  /*Check if the page title contains “vite”
If yes → test PASS
If no → test FAIL*/
});
/*This closes your test*/