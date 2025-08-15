const { chromium } = require('playwright');

const baseURL = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';

(async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  // TC001 - Login with valid credentials
  await page.goto(baseURL);
  await page.fill('input[name="username"]', 'Admin');
  await page.fill('input[name="password"]', 'admin123');
  await page.click('button[type="submit"]');
  const dashboardText = await page.textContent('h6');
  console.log('TC001:', dashboardText === 'Dashboard' ? 'PASS' : 'FAIL');
  // Logout after TC001
  try {
    await page.click('span.oxd-userdropdown-tab');
    await page.click('a:has-text("Logout")');
    await page.reload();
  } catch (e) {}

  // TC002 - Login with invalid credentials
  await page.goto(baseURL);
  await page.fill('input[name="username"]', 'Admin');
  await page.fill('input[name="password"]', 'wrongpass');
  await page.click('button[type="submit"]');
  const invalidText = await page.textContent('.oxd-alert-content-text');
  console.log('TC002:', invalidText === 'Invalid credentials' ? 'PASS' : 'FAIL');
  // Logout after TC002
  await page.reload();

  // TC003 - Blank credentials
  await page.goto(baseURL);
  await page.click('button[type="submit"]');
  const requiredCount1 = await page.locator('span:has-text("Required")').count();
  console.log('TC003:', requiredCount1 === 2 ? 'PASS' : 'FAIL');
  // Refresh after TC003, no logout
  await page.reload();

  // TC004 - Only username
  await page.goto(baseURL);
  await page.fill('input[name="username"]', 'Admin');
  await page.click('button[type="submit"]');
  const requiredCount2 = await page.locator('span:has-text("Required")').count();
  console.log('TC004:', requiredCount2 === 1 ? 'PASS' : 'FAIL');
  // No logout after TC004

  // TC005 - Only password
  await page.goto(baseURL);
  await page.fill('input[name="password"]', 'admin123');
  await page.click('button[type="submit"]');
  const requiredCount3 = await page.locator('span:has-text("Required")').count();
  console.log('TC005:', requiredCount3 === 1 ? 'PASS' : 'FAIL');
  // Logout after TC005
  try {
    await page.click('span.oxd-userdropdown-tab');
    await page.click('a:has-text("Logout")');
    await page.reload();
  } catch (e) {}

  // Refresh before TC006
  await page.reload();
  // TC006 - Forgot password link
  await page.goto(baseURL);
  await page.click('text=Forgot your password?');
  const url = page.url();
  console.log('TC006:', /requestPasswordResetCode/.test(url) ? 'PASS' : 'FAIL');

  await browser.close();
})();