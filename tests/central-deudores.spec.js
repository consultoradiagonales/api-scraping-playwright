import { test, expect } from '@playwright/test';

test.describe('BCRA - Central de Deudores', () => {
  test.beforeEach(async ({ page }) => {
      await page.goto('/situacion-crediticia/');
          await page.waitForLoadState('networkidle');
            });
              test('Página debe cargar correctamente', async ({ page }) => {
                  await expect(page).toHaveURL(/situacion-crediticia/);
                      const response = await page.goto('/situacion-crediticia/');
                          expect(response.status()).toBeLessThan(400);
                            });
                              test('Debe mostrar el título principal', async ({ page }) => {
                                  const titulo = page.locator('h1:has-text("Central de Deudores")');
                                      await expect(titulo).toBeVisible();
                                        });
                                          test('Debe mostrar el logo del BCRA', async ({ page }) => {
                                              const logo = page.locator('a[href="https://www.bcra.gob.ar/"]');
                                                  await expect(logo).toBeVisible();
                                                    });
                                                      test('Debe mostrar descripción de la página', async ({ page }) => {
                                                          const descripcion = page.locator('text=Obtené aquí un informe consolidado');
                                                              await expect(descripcion).toBeVisible();
                                                                });
                                                                  test('Debe mostrar el formulario de consulta', async ({ page }) => {
                                                                      const input = page.locator('input[placeholder="Ej.: 20-12345678-3"]');
                                                                          await expect(input).toBeVisible();
                                                                              const label = page.locator('label:has-text("CUIT, CUIL o CDI")');
                                                                                  await expect(label).toBeVisible();
                                                                                    });
                                                                                      test('Debe mostrar el botón Consultar', async ({ page }) => {
                                                                                          const boton = page.locator('button:has-text("Consultar")');
                                                                                              await expect(boton).toBeVisible();
                                                                                                  await expect(boton).toBeEnabled();
                                                                                                    });
                                                                                                      test('Input debe aceptar texto', async ({ page }) => {
                                                                                                          const input = page.locator('input[placeholder="Ej.: 20-12345678-3"]');
                                                                                                              await input.fill('20-12345678-3');
                                                                                                                  await expect(input).toHaveValue('20-12345678-3');
                                                                                                                    });
                                                                                                                      test('Menú debe estar visible', async ({ page }) => {
                                                                                                                          const menu = page.locator('nav');
                                                                                                                              await expect(menu).toBeVisible();
                                                                                                                                });
                                                                                                                                  test('Footer debe estar visible', async ({ page }) => {
                                                                                                                                      const footer = page.locator('footer');
                                                                                                                                          await expect(footer).toBeVisible();
                                                                                                                                            });
                                                                                                                                              test('Página debe tener título en head', async ({ page }) => {
                                                                                                                                                  const title = await page.title();
                                                                                                                                                      expect(title.length).toBeGreaterThan(0);
                                                                                                                                                        });
                                                                                                                                                        });
