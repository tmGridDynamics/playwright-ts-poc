import {test, expect} from '@playwright/test';
import {HomePage} from '../../pages.ts/HomePage';

test('verify playwright homepage title', async ({page}) => {
  const homePage = new HomePage(page);
  await homePage.navigate();
  await expect(page).toHaveTitle('Fast and reliable end-to-end testing for modern web apps | Playwright');
});
