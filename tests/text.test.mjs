import { afterEach, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { remote } from 'webdriverio';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const app = process.env.APP_APK ?? path.resolve(dir, '../../09_UIAutomator/app/build/outputs/apk/debug/app-debug.apk');
const pkg = 'ru.netology.testing.uiautomator';
let driver;
const byId = (id) => driver.$(`id=${pkg}:id/${id}`);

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
  await (await byId('userInput')).waitForDisplayed({ timeout: 10000 });
});

afterEach(async () => {
  if (driver) await driver.deleteSession();
  driver = undefined;
});

test('empty string and spaces preserve the existing text', async () => {
  const input = await byId('userInput');
  await input.setValue('Saved text');
  await (await byId('buttonChange')).click();
  await driver.waitUntil(async () => (await (await byId('textToBeChanged')).getText()) === 'Saved text', { timeout: 5000 });
  for (const value of ['', '   ']) {
    await input.clearValue();
    if (value) await input.setValue(value);
    const actualInput = await input.getText();
    assert.equal(await input.getAttribute('text'), value, `Input was not set correctly: ${actualInput}`);
    await (await byId('buttonChange')).click();
    assert.equal(await (await byId('textToBeChanged')).getText(), 'Saved text');
  }
});

test('new activity shows the exact entered text', async () => {
  const text = 'Netology 42';
  await (await byId('userInput')).setValue(text);
  await (await byId('buttonActivity')).click();
  const result = await byId('text');
  await result.waitForDisplayed({ timeout: 5000 });
  assert.equal(await driver.getCurrentActivity(), '.ShowTextActivity');
  assert.equal(await result.getText(), text);
});
