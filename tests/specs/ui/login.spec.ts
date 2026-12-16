import { test, expect } from '@playwright/test';
import { LoginPage } from '../../Pages/LoginPage';
import { users } from '../../data/user';



test('Se puede hacer log in con usuario y contraseña correctos', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login(users.standard_user.username, users.standard_user.password);

  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
});

test('No se puede iniciar sesión con un usuario bloqueado', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login(users.locked_out_user.username, users.locked_out_user.password);

  await expect(loginPage.errorMessage).toBeVisible();
  await expect(loginPage.errorMessage).toHaveText('Epic sadface: Sorry, this user has been locked out.');
});
