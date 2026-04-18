import { test } from '@playwright/test';
import testData from '../testData.json';

import { LoginPage } from '../pages/loginPage';
import { DashboardPage } from '../pages/dashboardPage';

test.describe('Asana Data Driven Suite', () => {

  for (const data of testData) {

    test(`Validate task: ${data.task}`, async ({ page }) => {

      const loginPage = new LoginPage(page);
      const dashboard = new DashboardPage(page);

      // 🔐 Login
      await loginPage.open();
      await loginPage.login('admin', 'password123');

      // 📂 Navigate
      await dashboard.navigateTo(data.app);

      // ✅ Validate task
      await dashboard.verifyTask(data.task);

      // 📌 Validate column
      await dashboard.verifyColumn(data.column);

      // 🏷️ Validate tags
      await dashboard.verifyTags(data.task, data.tags);

    });

  }

});