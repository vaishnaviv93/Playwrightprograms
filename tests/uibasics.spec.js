//import
const test = require("@playwright/test");


test('browsercontextplaywrighttest', async({browser})=>{
    //new context opened in browser
    const context  = await browser.newContext();
    //new page is opened
    const page =  await context.newPage();
    //new browser is opened
    await page.goto("https://google.com");
    //fetch title of the page
    console.log(await page.title());

});
