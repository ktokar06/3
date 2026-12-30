import { afterEach, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { remote } from 'webdriverio';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { MainPage } from './pageobjects/main.page.mjs';
import { ShowTextPage } from './pageobjects/show-text.page.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const app = process.env.APP_APK ?? path.resolve(dir, '../../09_UIAutomator/app/build/outputs/apk/debug/app-debug.apk');
const pkg = 'ru.netology.testing.uiautomator';
let driver;
let mainPage;
let showTextPage;

beforeEach(async () => {
  driver = await remote({
    hostname: '127.0.0.1', port: 4723, path: '/', logLevel: 'warn',
    capabilities: {
      platformName: 'Android',
      'appium:automationName': 'UiAutomator2',
      'appium:deviceName': 'MQA emulator',
      'appium:udid': process.env.ANDROID_SERIAL ?? 'emulator-5554',
      'appium:app': app,
      'appium:appPackage': pkg,
      'appium:appActivity': '.MainActivity',
      'appium:noReset': false,
      'appium:newCommandTimeout': 120
    }
  });
  mainPage = new MainPage(driver, pkg);
  showTextPage = new ShowTextPage(driver, pkg);
  await mainPage.waitForOpen();
});

afterEach(async () => {
  if (driver) await driver.deleteSession();
  driver = undefined;
});

test('empty string and spaces preserve the existing text', async () => {
  await mainPage.enterText('Saved text');
  await mainPage.changeText();
  await driver.waitUntil(async () => (await mainPage.textToBeChanged.getText()) === 'Saved text', { timeout: 5000 });
  for (const value of ['', '   ']) {
    await mainPage.userInput.clearValue();
    if (value) await mainPage.enterText(value);
    const actualInput = await mainPage.userInput.getText();
    assert.equal(await mainPage.userInput.getAttribute('text'), value, `Input was not set correctly: ${actualInput}`);
    await mainPage.changeText();
    assert.equal(await mainPage.textToBeChanged.getText(), 'Saved text');
  }
});

test('new activity shows the exact entered text', async () => {
  const text = 'Netology 42';
  await mainPage.enterText(text);
  await mainPage.openActivity();
  await showTextPage.waitForOpen();
  assert.equal(await driver.getCurrentActivity(), '.ShowTextActivity');
  assert.equal(await showTextPage.result.getText(), text);
});