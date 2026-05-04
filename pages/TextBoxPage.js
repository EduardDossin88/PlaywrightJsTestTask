class TextBoxPage {
  
  constructor(page) {
    
    this.page = page;
    
    this.userNameInput = page.locator('#userName');
    
    this.userEmailInput = page.locator('#userEmail');
    
    this.currentAddressInput = page.locator('#currentAddress');
    
    this.permanentAddressInput = page.locator('#permanentAddress');
    
    this.submitButton = page.locator('#submit');
    
    this.resultName = page.locator('#name');
    this.resultEmail = page.locator('#email');
    this.resultCurrentAddress = page.locator('p#currentAddress');
    this.resultPermanentAddress = page.locator('p#permanentAddress');
  }

  async navigate() {
    await this.page.goto('/text-box');
  }

  async fillForm(name, email, currentAddress, permanentAddress) {
    await this.userNameInput.fill(name);
    await this.userEmailInput.fill(email);
    await this.currentAddressInput.fill(currentAddress);
    await this.permanentAddressInput.fill(permanentAddress);
  }

  async submitForm() {
    await this.submitButton.scrollIntoViewIfNeeded();
    await this.submitButton.click();
  }
}

module.exports = { TextBoxPage };