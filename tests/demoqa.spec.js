const { test, expect } = require('@playwright/test');
const { TextBoxPage } = require('../pages/TextBoxPage');
const { CheckBoxPage } = require('../pages/CheckBoxPage');

test.describe('DemoQA Test Suite', () => {

  test('Test 1: Fill Text Box and verify results', async ({ page }) => {
    const textBoxPage = new TextBoxPage(page);
    await textBoxPage.navigate();

    const testData = {
      name: 'Bob Eduardovich',
      email: 'bob@gmail.com',
      currAddr: '101 Anne Lane, MO',
      permAddr: '102 Anne Lane, MO'
    };

    await textBoxPage.fillForm(testData.name, testData.email, testData.currAddr, testData.permAddr);
    await textBoxPage.submitForm();

    await expect(textBoxPage.resultName).toContainText(testData.name);
    await expect(textBoxPage.resultEmail).toContainText(testData.email);
    await expect(textBoxPage.resultCurrentAddress).toContainText(testData.currAddr);
    await expect(textBoxPage.resultPermanentAddress).toContainText(testData.permAddr);
  });

  test('Test 2: Check Box "Home" marks all child items', async ({ page }) => {
    const checkBoxPage = new CheckBoxPage(page);
    await checkBoxPage.navigate();

    await checkBoxPage.checkHome();
    await checkBoxPage.expandTree();

    await expect(checkBoxPage.getCheckedIcon('Desktop')).toBeVisible();
    await expect(checkBoxPage.getCheckedIcon('Documents')).toBeVisible();
    await expect(checkBoxPage.getCheckedIcon('Downloads')).toBeVisible();
  });

  test('Test 3: Negative Test - Invalid Email Validation', async ({ page }) => {
    const textBoxPage = new TextBoxPage(page);
    await textBoxPage.navigate();

    await textBoxPage.fillForm('Bob Eduardovich', '%34343-@gmail.bob.555', '', '');
    await textBoxPage.submitForm();

    await expect(textBoxPage.userEmailInput).toHaveClass(/field-error/);
    await expect(textBoxPage.resultEmail).not.toBeVisible();
  });
});