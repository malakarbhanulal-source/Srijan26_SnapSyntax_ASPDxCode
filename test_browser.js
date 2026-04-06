const puppeteer = require('puppeteer');

(async () => {
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    page.on('console', msg => console.log('PAGE LOG:', msg.text()));
    page.on('pageerror', error => console.log('PAGE ERROR:', error.message));

    console.log("Navigating to localhost:5173");
    await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' });
    
    console.log("DOM state check 1 (canvas exists):", await page.$('canvas') ? 'Yes' : 'No');

    console.log("Clicking 'Skip Tunnel'...");
    const btn = await page.$x("//button[contains(text(), 'Skip Tunnel')]");
    if (btn.length > 0) {
        await btn[0].click();
    } else {
        console.log("Skip tunnel button not found!");
    }

    console.log("Waiting 2s...");
    await new Promise(r => setTimeout(r, 2000));
    
    console.log("DOM state check 2 (canvas exists):", await page.$('canvas') ? 'Yes' : 'No');
    
    console.log("Waiting 6s...");
    await new Promise(r => setTimeout(r, 6000));

    console.log("DOM state check 3 (canvas exists):", await page.$('canvas') ? 'Yes' : 'No');

    await browser.close();
})();
