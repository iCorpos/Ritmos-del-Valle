const { test, expect } = require('@playwright/test');

test('abre la taquilla cuando las credenciales coinciden', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Usuario').fill('Operario');
  await page.getByLabel('Contraseña').fill('Caliventas');
  await page.getByRole('button', { name: 'Ingresar' }).click();
  await expect(page).toHaveURL(/taquilla\.html$/);
  await expect(page.getByRole('heading', { name: 'Próximos conciertos' })).toBeVisible();
});

test('rechaza una contraseña incorrecta y conserva el formulario', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Usuario').fill('Operario');
  await page.getByLabel('Contraseña').fill('otra-clave');
  await page.getByRole('button', { name: 'Ingresar' }).click();
  await expect(page.getByRole('alert')).toHaveText('Usuario o contraseña incorrectos.');
  await expect(page.getByRole('heading', { name: 'Acceso a taquilla' })).toBeVisible();
});
