class CheckBoxPage {
  constructor(page) {
    this.page = page;
    
    this.homeNode = page.locator('.rc-tree-treenode').filter({ hasText: 'Home' });
    
    this.homeCheckbox = this.homeNode.locator('.rc-tree-checkbox');
    
    this.homeSwitcher = this.homeNode.locator('.rc-tree-switcher');
    
    this.resultText = page.locator('#result');
  }

  async navigate() {
    await this.page.goto('/checkbox');
    await this.page.addStyleTag({
      content: `
        iframe { display: none !important; }
        #fixedban { display: none !important; }
        footer { display: none !important; }
        [id^="google_ads"] { display: none !important; }
      `
    });
  }

  async checkHome() {
    await this.homeCheckbox.click();
  }

  async expandTree() {
    await this.homeSwitcher.click();
  }

  getCheckedIcon(name) {
    return this.page.locator('.rc-tree-treenode')
                    .filter({ hasText: name })
                    .locator('.rc-tree-checkbox-checked');
  }
}

module.exports = { CheckBoxPage };