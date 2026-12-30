import { BasePage } from './base.page.mjs';

export class ShowTextPage extends BasePage {
  get result() { return this.byId('text'); }

  async waitForOpen() {
    await this.result.waitForDisplayed({ timeout: 5000 });
  }
}