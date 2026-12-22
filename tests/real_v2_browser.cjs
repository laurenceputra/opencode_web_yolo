// Real bundled UI sign-in smoke; uses the image's globally installed Playwright.
const { chromium, expect } = require('/usr/local/lib/node_modules/@playwright/test')
const base = process.argv[2]
// Hard deadline also bounds launch/close and assertions, not just locator waits.
const deadline = setTimeout(() => {
  console.error('Browser acceptance exceeded 120-second overall deadline')
  process.exit(1)
}, 120000)

// Rune overlays provide semantic bounds but deliberately ignore pointer events.
// Send real pointer input to the canvas at the control's current position.
async function clickCanvasControl(page, control) {
  await expect(control).toBeVisible()
  await expect(control).toBeEnabled()
  const bounds = await control.boundingBox()
  if (!bounds) throw new Error('Canvas control has no visible bounds')
  await page.mouse.click(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2)
}

async function main() {
  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] })
  try {
    const page = await browser.newPage()
    page.setDefaultTimeout(15000)
    page.setDefaultNavigationTimeout(30000)
    await page.goto(base)
    const button = name => page.getByRole('button', { name, exact: true })
    const usePassword = button('Use password')
    await expect(usePassword).toBeVisible({ timeout: 15000 })
    const canvas = await page.locator('canvas[data-rune-canvas]').count() > 0
    const password = canvas
      ? page.getByRole('textbox', { name: 'Password', exact: true })
      : page.locator('input[name="password"]')
    const signedIn = canvas ? button('Home') : page.locator('[data-action="home-add-project"]')
    const click = control => canvas ? clickCanvasControl(page, control) : control.click()

    await click(usePassword)
    if (canvas) {
      // The bundled UI prefills the same-origin address. Clicking Password
      // focuses Rune's native keyboard input for that canvas control.
      await expect(page.getByRole('textbox', { name: 'Server address', exact: true }))
        .toHaveValue(new URL(base).origin)
      await click(password)
      await page.keyboard.type('ci-secret')
    } else {
      await page.locator('input[name="server"]').fill(base)
      await password.fill('ci-secret')
    }

    // Observe the app's own successful protected request; don't send a request
    // on its behalf or accept the sign-in form merely disappearing.
    const projectURL = new URL('/api/project', base).href
    const projectLoaded = () => page.waitForResponse(
      response => response.url() === projectURL && response.request().method() === 'GET' && response.ok(),
      { timeout: 30000 }
    )
    await Promise.all([projectLoaded(), click(button('Connect'))])
    await expect(signedIn).toBeVisible({ timeout: 30000 })
    await expect(password).toHaveCount(0, { timeout: 30000 })
    // The app must retain a working connection after a full reload, not merely
    // hide the sign-in form on submit. No provider credentials/model calls needed.
    await Promise.all([projectLoaded(), page.reload()])
    await expect(signedIn).toBeVisible({ timeout: 30000 })
    await expect(usePassword).toHaveCount(0)
    console.log('PASS: real OpenCode 2.x browser password connection and reload')
  } finally {
    await browser.close()
  }
}
main().catch(error => { console.error(error); process.exitCode = 1 }).finally(() => clearTimeout(deadline))
