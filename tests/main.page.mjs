import { BasePage } from './base.page.mjs';

export class MainPage extends BasePage {
  get userInput() { return this.byId('userInput'); }
  get changeButton() { return this.byId('buttonChange'); }
  get activityButton() { return this.byId('buttonActivity'); }
  get textToBeChanged() { return this.byId('textToBeChanged'); }

  async waitForOpen() {
    await this.userInput.waitForDisplayed({ timeout: 10000 });
  }

  async enterText(value) {
    await this.userInput.setValue(value);
  }

  async changeText() {
    await this.changeButton.click();
  }

  async openActivity() {
    await this.activityButton.click();
  }
}