# Appium Mobile Automation - Android API Demos

This project is a mobile automation testing practice using Appium, WebdriverIO, JavaScript, and UiAutomator2 on a real Android device.

The test validates user interaction on the Android API Demos app, specifically on:

**Views / Controls / 1. Light Theme**

## Scenario Covered

- Open Android API Demos app
- Navigate to Views
- Navigate to Controls
- Open 1. Light Theme
- Input text into hint text field
- Select Checkbox 1 and Checkbox 2
- Select RadioButton 1
- Tap Star
- Toggle Toggle 1 and Toggle 2
- Open Mercury dropdown and select Mars
- Verify textColorPrimary, textColorSecondary, and textColorTertiary
- Scroll down and scroll back to top
- Tap Save button

## Tools Used

- Appium
- WebdriverIO
- JavaScript
- Node.js
- UiAutomator2
- Appium Inspector
- Android Real Device
- Android API Demos APK

## How to Run

```bash
npm install
appium
adb devices
node apiDemosLightTheme.test.js
```

## Locator Examples

```javascript
await driver.$('android=new UiSelector().text("Views")').click();
await driver.$("id=io.appium.android.apis:id/edit").setValue("Hello Appium");
await driver.$("~Checkbox 1").click();
await driver.$('android=new UiSelector().text("Mars")').click();
```

## Test Result

The automation successfully performs navigation, input text, checkbox selection, radio button selection, star interaction, toggle action, dropdown selection, text validation, scrolling, and save action.

## Notes

This project uses a demo Android application for learning and QA automation portfolio purposes. It does not automate any production application or third-party app without permission.