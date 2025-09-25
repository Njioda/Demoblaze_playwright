import { test, expect } from '@playwright/test';

const UserName = `Demo_${Date.now()}`;
const PassWord = 'password123';

test('Créer et se connecter avec un nouvel utilisateur (dans un seul test)', async ({ page }) => {
  await page.goto('https://demoblaze.com/');

  // SIGN UP
  await page.click('#signin2');
  await page.fill('#sign-username', UserName);
  await page.fill('#sign-password', PassWord);

  page.once('dialog', async dialog => {
    expect(dialog.message()).toBe('Sign up successful.');
    await dialog.accept();
  });

  await page.getByRole('button', { name: 'Sign up' }).click();
  await page.waitForTimeout(1000); // Warten auf UI-Stabilität

  // LOGIN
  await page.click('#login2');
  await page.fill('#loginusername', UserName);
  await page.fill('#loginpassword', PassWord);

  await page.getByRole('button', { name: 'Log in' }).click();

  // Warten, bis das "Welcome Demo_xxx" sichtbar ist
  await expect(page.locator('#nameofuser')).toContainText(UserName);
});
