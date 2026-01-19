require('dotenv').config();
const { chromium } = require('playwright');
const fs = require('fs').promises;
const { sendPublicAlert } = require('./notifier/emailNotifier');

async function main() {
  const urlsFile = 'urls.json';
  const stateFile = 'state.json';

  let urls;
  try {
    const data = await fs.readFile(urlsFile, 'utf8');
    urls = JSON.parse(data);
    if (!Array.isArray(urls)) {
      throw new Error('URLs file must contain an array');
    }
    urls = urls.filter(url => typeof url === 'string' && url.trim());
  } catch (error) {
    console.error(`Error reading ${urlsFile}:`, error.message);
    process.exit(1);
  }

  if (urls.length === 0) {
    console.error('No URLs found in urls.txt');
    process.exit(1);
  }

  // Read previous state
  let previousState = {};
  try {
    const stateData = await fs.readFile(stateFile, 'utf8');
    previousState = JSON.parse(stateData);
  } catch (error) {
    // File doesn't exist or invalid, start with empty state
    previousState = {};
  }

  const browser = await chromium.launch({ headless: true });
  const currentState = {};

  try {
    for (const url of urls) {
      const page = await browser.newPage();
      try {
        await page.goto(url, { waitUntil: 'networkidle' });
        // Additional wait for dynamic content
        await page.waitForTimeout(3000);

        // Check for private account indicator
        const privateText = await page.locator('text=/This account is private/i').isVisible();

        const status = privateText ? 'PRIVATE' : 'PUBLIC';
        currentState[url] = status;  // Default to current status
        console.log(`${url}: ${status}`);

        // Check for transition from PRIVATE to PUBLIC
        if (previousState[url] === 'PRIVATE' && status === 'PUBLIC') {
          console.log(`Transition detected: ${url} went from PRIVATE to PUBLIC`);
          try {
            await sendPublicAlert(url);
            // Keep currentState[url] as 'PUBLIC' (already set)
          } catch (error) {
            console.error(`Failed to send alert for ${url}:`, error.message);
            currentState[url] = previousState[url];  // Revert to previous state
          }
        }
      } catch (error) {
        console.error(`Error checking ${url}:`, error.message);
      } finally {
        await page.close();
      }
    }
  } finally {
    await browser.close();
  }

  // Write current state to file
  try {
    await fs.writeFile(stateFile, JSON.stringify(currentState, null, 2));
  } catch (error) {
    console.error(`Error writing ${stateFile}:`, error.message);
  }
}

main();