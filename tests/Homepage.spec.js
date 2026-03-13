const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const languageData = require('../test-data/languages.json');

for (const lang of languageData.languages) {

  test(`Validate amazon labels for ${lang}`, async ({ page }) => {

    const homepageObj = new HomePage(page);

    await homepageObj.gotoHomePage();

    await homepageObj.selectLanguage(lang);

    const labels = languageData.translations[lang];

    await homepageObj.validateLabels(labels);

  });

}