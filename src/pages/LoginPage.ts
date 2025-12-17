import { expect, Locator, Page } from "@playwright/test";

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly continueButton: Locator;
  readonly otpInputBox1: Locator;
  readonly otpInputBox2: Locator;
  readonly otpInputBox3: Locator;
  readonly otpInputBox4: Locator;
  readonly submitButton: Locator;
  readonly overlayImage: Locator;
  readonly alertMessage: Locator;
  readonly alertForWrongOTP: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.getByRole("textbox", { name: "User ID" });
    this.passwordInput = page.getByRole("textbox", { name: "Password" });
    this.loginButton = page.getByRole("button", { name: "Log In" });
    this.continueButton = page.getByRole("button", { name: "Continue" });
    this.otpInputBox1 = page.getByRole("textbox").first();
    this.otpInputBox2 = page.getByRole("textbox").nth(1);
    this.otpInputBox3 = page.getByRole("textbox").nth(2);
    this.otpInputBox4 = page.getByRole("textbox").nth(3);
    this.submitButton = page.getByRole("button", { name: "Submit" });
    this.overlayImage = page.getByRole("img", { name: "Overlay Image" });
    this.alertMessage = page.getByRole("alert", { name: "Username Password Not Match" });
    this.alertForWrongOTP = page.getByRole("alert", { name: "The submitted One-Time" });

  }

  async goToUrl(): Promise<void> {
    await this.page.goto(process.env.BASE_URL as string);
    await this.page.waitForLoadState("networkidle");
  }



  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
  async continueToProceed() {
    await this.continueButton.click();
  }

  
  //   async fillOtpBoxes(page: Page, values: string[]): Promise<void> {
  //     const textboxes = page.getByRole("textbox");
  //     await page.getByRole("textbox").first().click();
  //     for (let i = 0; i < values.length; i++) {
  //       await textboxes.nth(i).fill(values[i]);
  //     }
  //   }

  async fillOtpBoxes(): Promise<void> {
    await this.otpInputBox1.click();
    await this.otpInputBox1.fill("1", { timeout: 5000 });
    await this.otpInputBox2.fill("1");
    await this.otpInputBox3.fill("1");
    await this.otpInputBox4.fill("1");
  }

   async fillwithWrongOtpValue(): Promise<void> {
    await this.otpInputBox1.click();
    await this.otpInputBox1.fill("8", { timeout: 5000 });
    await this.otpInputBox2.fill("1");
    await this.otpInputBox3.fill("1");
    await this.otpInputBox4.fill("1");
  }
}
