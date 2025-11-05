import type { Page } from "@playwright/test";
export class HomePage {
    readonly page: Page;
    readonly getStartedLink: any;

    constructor(page: Page) {
        this.page = page;
        this.getStartedLink = page.locator("text=Get Started");
    }
    async navigate(){
        await this.page.goto("/");
    }
    async clickGetStarted(){
        await this.getStartedLink.click();
    }
}