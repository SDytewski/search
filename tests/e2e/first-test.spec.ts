import { test } from '@playwright/test'

test('this is a first test', async ({ page }) => {
   await page.goto('https://playground.bondaracademy.com');

})

