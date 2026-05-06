const { remote } = require("webdriverio");

const capabilities = {
  platformName: "Android",
  "appium:automationName": "UiAutomator2",
  "appium:deviceName": "Android Device",
  "appium:udid": "00751446103c1105",
  "appium:appPackage": "io.appium.android.apis",
  "appium:appActivity": ".ApiDemos",
  "appium:noReset": false,
  "appium:newCommandTimeout": 3600,
};

const wdOpts = {
  hostname: "127.0.0.1",
  port: 4723,
  path: "/",
  capabilities,
};

async function runTest() {
  const driver = await remote(wdOpts);

  try {
    console.log("Step 1: Open Views");
    await driver.$('android=new UiSelector().text("Views")').click();

    console.log("Step 2: Open Controls");
    await driver.$('android=new UiSelector().text("Controls")').click();

    console.log("Step 3: Open 1. Light Theme");
    await driver.$('android=new UiSelector().text("1. Light Theme")').click();

    console.log("Step 4: Input text into hint text field");
    await driver.$("id=io.appium.android.apis:id/edit").setValue("Hello Appium");

    console.log("Step 5: Click Checkbox 1");
    await driver.$("~Checkbox 1").click();

    console.log("Step 6: Click Checkbox 2");
    await driver.$("~Checkbox 2").click();

    console.log("Step 7: Select RadioButton 1");
    await driver.$("~RadioButton 1").click();

    console.log("Step 8: Click Star");
    await driver.$("~Star").click();

    console.log("Step 9: Toggle Toggle 1");
    await driver.$("id=io.appium.android.apis:id/toggle1").click();

    console.log("Step 10: Toggle Toggle 2");
    await driver.$("id=io.appium.android.apis:id/toggle2").click();

    console.log("Step 11: Open Mercury dropdown");
    await driver.$("id=io.appium.android.apis:id/spinner1").click();

    console.log("Step 12: Select Mars from dropdown");
    await driver.$('android=new UiSelector().text("Mars")').click();

    console.log("Step 13: Verify textColorPrimary is displayed");
    const primaryText = await driver.$("~textColorPrimary");
    console.log("textColorPrimary displayed:", await primaryText.isDisplayed());

    console.log("Step 14: Verify textColorSecondary is displayed");
    const secondaryText = await driver.$("~textColorSecondary");
    console.log("textColorSecondary displayed:", await secondaryText.isDisplayed());

    console.log("Step 15: Verify textColorTertiary is displayed");
    const tertiaryText = await driver.$("~textColorTertiary");
    console.log("textColorTertiary displayed:", await tertiaryText.isDisplayed());

    console.log("Step 16: Scroll down to bottom");
    await driver.$(
      'android=new UiScrollable(new UiSelector().scrollable(true)).scrollToEnd(1)'
    );

    console.log("Step 17: Scroll back to top");
    await driver.$(
      'android=new UiScrollable(new UiSelector().scrollable(true)).scrollToBeginning(1)'
    );

    console.log("Step 18: Click Save");
    await driver.$("id=io.appium.android.apis:id/button").click();

    console.log("Test completed successfully!");
  } catch (error) {
    console.error("Test failed:", error.message);
  } finally {
    await driver.deleteSession();
  }
}

runTest();