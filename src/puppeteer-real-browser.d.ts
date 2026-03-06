import type { Browser, Page } from "puppeteer";

declare module "puppeteer-real-browser" {
    export function connect(options?: object): Promise<{
        browser: Browser;
        page: Page;
    }>;
}
