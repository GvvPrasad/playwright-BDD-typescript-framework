import { Page } from "@playwright/test";

export class signupAndLogin {
  constructor(private readonly page: Page) {}

  protected readonly loginEmail = this.page.locator('[data-qa="login-email"]');
  protected readonly loginPassword = this.page.getByPlaceholder("Password");
  protected readonly loginButton = this.page.getByRole("button", {name: "Login"});
  protected readonly signUpName = this.page.getByPlaceholder("Name");
  protected readonly signupEmail = this.page.locator('[data-qa="signup-email"]');
  protected readonly signup = this.page.getByRole("button", { name: "Signup" });

  async login(email?: string, password?: string) {
    if (email !== undefined) {
      await this.loginEmail.fill(email);
    }
    if (password !== undefined) {
      await this.loginPassword.fill(password);
    }
    await this.loginButton.click();
  }
}
