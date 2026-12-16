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

test('No se puede iniciar sesión con un usuario que no existe', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login(users.invalid_user.username, users.invalid_user.password);

  await expect(loginPage.errorMessage).toBeVisible();
  await expect(loginPage.errorMessage).toHaveText('Epic sadface: Username and password do not match any user in this service');
});

test('No se puede iniciar sesión con una contraseña incorrecta', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login(users.invalid_password_user.username, users.invalid_password_user.password);

  await expect(loginPage.errorMessage).toBeVisible();
  await expect(loginPage.errorMessage).toHaveText('Epic sadface: Username and password do not match any user in this service');
});
