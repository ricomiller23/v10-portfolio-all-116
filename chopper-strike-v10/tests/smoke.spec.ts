import { test, expect } from '@playwright/test';
import path from 'path';

const ARTIFACTS_DIR = '/Users/ericmiller/.gemini/antigravity/brain/80119e8e-d438-4cbb-8e37-1f7d90db4395';

test('Chopper Strike 3D Smoke Test - Visuals, Realistic Models, Orbit & Views', async ({ page, isMobile }) => {
  await page.goto('/');

  // Verify Page Title & Canvas
  await expect(page).toHaveTitle(/CHOPPER STRIKE/);
  const canvas = page.locator('canvas');
  await expect(canvas).toBeVisible({ timeout: 10000 });

  // Verify HUD ribbons
  await expect(page.getByText('Tan Force', { exact: true })).toBeVisible();
  await expect(page.getByText('Olive Force', { exact: true })).toBeVisible();

  // Allow 3D canvas animation to settle initial frame
  await page.waitForTimeout(1500);

  const prefix = isMobile ? 'mobile_390x844' : 'desktop_1440x900';

  // 1. Initial 3/4 Briefing Screenshot showing Realistic Models & Random Lakes
  const briefingShot = path.join(ARTIFACTS_DIR, `${prefix}_briefing_realistic.png`);
  await page.screenshot({ path: briefingShot });

  // 2. Test Camera Perspectives Menu
  const viewsBtn = page.getByRole('button', { name: /Views/i });
  if (await viewsBtn.isVisible()) {
    await viewsBtn.click();
    await page.waitForTimeout(300);

    // Click Tan Commander preset
    const tanSeatBtn = page.getByText('Tan Commander');
    if (await tanSeatBtn.isVisible()) {
      await tanSeatBtn.click();
      await page.waitForTimeout(800);
      const tanSeatShot = path.join(ARTIFACTS_DIR, `${prefix}_tan_commander_view.png`);
      await page.screenshot({ path: tanSeatShot });
    }

    // Switch to Side Profile
    await viewsBtn.click();
    await page.waitForTimeout(300);
    const profileBtn = page.getByText('Side Profile');
    if (await profileBtn.isVisible()) {
      await profileBtn.click();
      await page.waitForTimeout(800);
      const profileShot = path.join(ARTIFACTS_DIR, `${prefix}_profile_view.png`);
      await page.screenshot({ path: profileShot });
    }

    // Switch back to 3/4 Briefing
    await viewsBtn.click();
    await page.waitForTimeout(300);
    const briefingBtn = page.getByText('3/4 Briefing');
    if (await briefingBtn.isVisible()) {
      await briefingBtn.click();
      await page.waitForTimeout(800);
    }
  }

  // 3. Confirm Deployment if in setup phase, or roll directly
  const confirmBtn = page.getByRole('button', { name: /CONFIRM DEPLOYMENT/i });
  if (await confirmBtn.isVisible()) {
    await confirmBtn.click();
  }

  // 4. Now in Roll phase
  const rollBtn = page.getByRole('button', { name: /ROLL DICE/i });
  if (await rollBtn.isVisible()) {
    await rollBtn.click();
  }

  // 5. Verify Dice results rendered & guidance message shown
  await expect(page.getByText(/Dice:/i)).toBeVisible({ timeout: 5000 });
  await page.waitForTimeout(600);

  const afterRollShot = path.join(ARTIFACTS_DIR, `${prefix}_ready_to_move.png`);
  await page.screenshot({ path: afterRollShot });
});
