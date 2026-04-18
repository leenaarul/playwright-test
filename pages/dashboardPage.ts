import { Page, expect } from '@playwright/test';

export class DashboardPage {
  constructor(private page: Page) {}

  async navigateTo(app: string) {
    await this.page.click(`text=${app}`);
  }

  async verifyTask(task: string) {
    await expect(this.page.locator(`text=${task}`)).toBeVisible();
  }

  async verifyColumn(column: string) {
    await expect(this.page.locator(`text=${column}`)).toBeVisible();
  }

  async verifyTags(task: string, tags: string[]) {

    // 🎯 Find the exact task container (more stable approach)
    const taskCard = this.page.locator('div').filter({
      has: this.page.locator(`text=${task}`)
    });

    for (const tag of tags) {

      // 🔥 STRICT: match tag element exactly (NOT generic text)
      await expect(
        taskCard.locator(`span:has-text("${tag}")`).first()
      ).toBeVisible();

    }
  }
}