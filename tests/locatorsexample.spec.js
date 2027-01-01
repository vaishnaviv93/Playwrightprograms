//special locator
/* syntax
getByRole('element role',{name: 'element name'});
getByLabel('labelname');
getByPlaceholder('placeholdertext');
getByText('Textmessage');
*/

const test = require("@playwright/test");
test('speciallocators', async({page})=>{
await page.goto("https://selenium.qabible.in/index.php");
await page.getByRole('link',{name:'Input Form'}).click();
await page.getByRole('link', {name:'Checkbox Demo'}).click();
await page.getByLabel('Click on this check box').check();
await page.getByRole('link', {name:'Radio Buttons Demo'}).click();
await page.getByLabel('19 t0 44').check();
await page.getByRole('link', {name:'Select Input'}).click();
await page.getByLabel('Select Color').selectOption("Red");
await page.getByRole('link', {name:'Form Submit', exact:true}).click();
await page.getByPlaceholder('First name').fill("Vaishnavi");
await page.getByPlaceholder('Last name').fill("V");
await page.getByPlaceholder('Username').fill("vaishnavi_93");
await page.getByPlaceholder('City').fill("Ernakulam");
await page.getByPlaceholder('State').fill("kerala");
await page.getByPlaceholder('Zip').fill("682045");
await page.getByLabel('Agree to terms and conditions').check();
await page.getByRole('button',{name:'Submit form'}).click();
await page.getByRole('link', {name: 'Simple Form Demo'}).click();
await page.getByPlaceholder('Message').fill("Hello");
await page.getByRole('button',{name: 'Show Message'}).click();
await page.getByText('Your Message : Hello').isVisible();
await page.getByRole('link',{name: 'Home'}).click();
})

//CSS selector
/* syntax
page.locator("CSS selector");CSS slector: #ID or .class
*/

test.only('CSSselector', async({page})=>{
    await page.goto("https://www.saucedemo.com/");
    await page.locator("#user-name").fill("standard_user");
    await page.locator("#password").fill("secret_sauce");
    await page.locator("[name='login-button']").click();
})
