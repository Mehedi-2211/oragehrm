const { chromium } = require('playwright');

(async () => {
  // Launch browser
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  // Login
  await page.goto('https://opensource-demo.orangehrmlive.com/');
  await page.fill('input[name="username"]', 'Admin');
  await page.fill('input[name="password"]', 'admin123');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(2000);

  // Navigate to Apply Leave
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/leave/applyLeave');

  // Select Leave Type
  // Click the dropdown arrow icon
  await page.waitForSelector('//i[contains(@class,"oxd-icon") and contains(@class,"bi-caret-down-fill")]', { timeout: 60000 });
  await page.click('//i[contains(@class,"oxd-icon") and contains(@class,"bi-caret-down-fill")]');
  await page.waitForTimeout(1000); // Wait for dropdown options to render
  // Select CAN - Maternity from dropdown
  await page.waitForSelector('//span[text()="CAN - Maternity"]', { timeout: 60000 });
  await page.click('//span[text()="CAN - Maternity"]');

  // Select Start Date
  await page.waitForSelector('//input[@placeholder="yyyy-mm-dd" and ancestor::div[label[text()="From Date"]]]', { timeout: 60000 });
  await page.fill('//input[@placeholder="yyyy-mm-dd" and ancestor::div[label[text()="From Date"]]]', '2025-08-20');

  // Select End Date
  await page.waitForSelector('//input[@placeholder="yyyy-mm-dd" and ancestor::div[label[text()="To Date"]]]', { timeout: 60000 });
  await page.fill('//input[@placeholder="yyyy-mm-dd" and ancestor::div[label[text()="To Date"]]]', '2025-08-22');

  // Add Comment
  await page.waitForSelector('//label[text()="Comments"]/../following-sibling::div//textarea', { timeout: 60000 });
  await page.fill('//label[text()="Comments"]/../following-sibling::div//textarea', 'Family function');

  // Click Apply
  await page.waitForSelector('//button[@type="submit"]', { timeout: 60000 });
  await page.click('//button[@type="submit"]');

  // Wait a bit to see result
  await page.waitForTimeout(3000);

  // Close
  await browser.close();
})();
