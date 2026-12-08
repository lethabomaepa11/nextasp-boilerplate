import { test, expect } from '@playwright/test';

type Forecast = { date: string; temperatureC: number; summary: string };

test('built landing page fetches real ASP.NET forecasts through the generated client', async ({ page, request }) => {
  if (process.env.SMOKE_DOCKER_DEMO === '1') {
    const health = await request.get('/healthz');
    expect(health.ok()).toBe(true);
    expect(await health.json()).toEqual({ status: 'ok' });
    expect((await request.get('/swagger/v1/swagger.json')).status()).toBe(404);
    expect((await request.get('/WeatherForecast')).status()).toBe(404);
  } else {
    const spec = await request.get('http://127.0.0.1:47115/swagger/v1/swagger.json');
    expect(spec.ok()).toBe(true);
    expect((await spec.json()).paths['/WeatherForecast'].get).toBeDefined();
  }

  await page.goto('/');
  const returned = page.waitForResponse(r =>
    r.request().method() === 'GET' && new URL(r.url()).pathname === '/api/WeatherForecast'
  );
  await page.getByRole('button', { name: 'Fetch Weather Forecast' }).click();
  const response = await returned;
  expect(response.ok()).toBe(true);
  const rows: Forecast[] = await response.json();
  expect(rows).toHaveLength(5);
  expect(new Set(rows.map(r => r.date)).size).toBe(5);
  for (const forecast of rows) {
    expect(forecast.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(Number.isInteger(forecast.temperatureC)).toBe(true);
    expect(forecast.summary.length).toBeGreaterThan(0);
    const row = page.getByRole('row').filter({ has: page.getByRole('cell', { name: forecast.date, exact: true }) });
    await expect(row.getByRole('cell', { name: forecast.summary, exact: true })).toBeVisible();
    await expect(row.getByRole('cell', { name: forecast.temperatureC + '°C', exact: true })).toBeVisible();
  }
});
