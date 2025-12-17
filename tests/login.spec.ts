import { expect, test } from "../src/fixtures/baseFixture";

test("Successful login with valid credentials", async ({ loginPage }) => {
  await loginPage.goToUrl();
  await loginPage.login(`${process.env.USER_NAME}`, `${process.env.PASS_WORD}`);
  await expect(loginPage.continueButton).toBeVisible();
  await loginPage.continueToProceed();
  await expect(loginPage.otpInputBox1).toBeVisible({ timeout: 10000 });
  await loginPage.fillOtpBoxes();
  await expect(loginPage.submitButton).toBeVisible();
  await loginPage.submitButton.click();
  await expect(loginPage.overlayImage).toBeVisible();
  await loginPage.overlayImage.click();
});

test(" Failed login with invalid credentials", async ({ loginPage }) => {
  await loginPage.goToUrl();
  await loginPage.login(
    `${process.env.WRONG_USERNAME}`,
    `${process.env.WRONG_PASSWORD}`
  );
  await expect(loginPage.alertMessage).toBeVisible();
});

test(" Failed login with invalid otp", async ({ loginPage }) => {
  await loginPage.goToUrl();
  await loginPage.login(`${process.env.USER_NAME}`, `${process.env.PASS_WORD}`);
  await expect(loginPage.continueButton).toBeVisible();
  await loginPage.continueToProceed();
  await expect(loginPage.otpInputBox1).toBeVisible({ timeout: 10000 });
  await loginPage.fillwithWrongOtpValue();
  await expect(loginPage.submitButton).toBeVisible();
  await loginPage.submitButton.click();
  await expect(loginPage.alertForWrongOTP).toBeVisible();
});
