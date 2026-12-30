import { expect, Page } from "@playwright/test";

export class headerSection {
    constructor(private readonly page: Page) { }
    protected readonly home = this.page.getByRole("link", { name: "Home" });
    protected readonly products = this.page.getByRole("link", { name: "Products" });
    protected readonly cart = this.page.getByRole("link", { name: "Cart" });
    protected readonly signupLogin = this.page.getByRole("link", { name: "Signup / Login" });
    protected readonly contactus = this.page.getByRole("link", { name: "Contact us" });
    protected readonly logout = this.page.getByRole("link", { name: "Logout" });
    protected readonly deleteAccount = this.page.getByRole("link", { name: "Delete Account" });
    protected readonly loginAs = this.page.locator( "ul[class='nav navbar-nav'] li a b" );

    async goToHomePage() {
        await this.home.click();
    }

    async goToProductsPage() {
        await this.products.click();
    }

    async goToCartPage() {
        await this.cart.click();
    }

    async goToSignUpLoginPage() {
        await this.signupLogin.click();
    }

    async goToContactUsPage() {
        await this.contactus.click();
    }

    async logoutUser() {
        await this.logout.click();
    }

    async deletUser() {
        await this.deleteAccount.click();
    }

    async loggedUser() {
        await expect(this.loginAs).toBeVisible();
        const logeduser = await this.loginAs.innerText();
        return logeduser;
    }
}
