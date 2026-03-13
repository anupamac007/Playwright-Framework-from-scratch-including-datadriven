const { expect } = require('@playwright/test');

exports.HomePage = class HomePage {

  constructor(page) {
    this.page = page;

    //selectors
    this.languageoption = 'button[aria-label="Expand to Change Language or Country"]';
    this.updatelocation = '.nav-line-2.nav-progressive-content';
    this.alloption = '.hm-icon-label';
  }

  async gotoHomePage() {
    await this.page.goto(process.env.URL);
  }

async selectLanguage(language) {

  const languageCode = {
    "English": "en_IN",
    "हिन्दी": "hi_IN"
  };

  await this.page.goto(`https://www.amazon.in/?language=${languageCode[language]}`);

  await this.page.waitForLoadState('domcontentloaded');

  // wait for page UI to load
  await this.page.locator(this.updatelocation).waitFor();

}
  async validateLabels(expectedLabels){

    const updatelocationText = await this.page.locator(this.updatelocation).textContent();
    const alloptionText = await this.page.locator(this.alloption).textContent();

    expect(updatelocationText.trim()).toContain(expectedLabels.location);
    expect(alloptionText.trim()).toContain(expectedLabels.option1);
  }
}