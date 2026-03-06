import puppeteer from "puppeteer";
import { format, Url, parse } from "url";
import { connect } from "puppeteer-real-browser";

async function getCampaignId(url: Url) {
    console.log("Looking for campaign_id...");
    const { browser, page } = await connect({
        headless: false,
        args: ["--user-data-dir=./user_data"],
        customConfig: {},
        turnstile: true,
        connectOption: {},
        disableXvfb: false,
    });
    try {
        await page.goto(format(url));

        await page.waitForSelector('img[data-tag="avatar"]');
        const src = await page.$eval('img[data-tag="avatar"]', (img) => img.src);
        const campaignId = src.toString().split("campaign/")[1].split("/")[0];
        console.log(`The campaign_id for ${url.href} is ${campaignId}`);
    } finally {
        try {
            browser!.close();
        } catch (err) {}
    }
}

async function main(): Promise<void> {
    const urlArg = process.argv.slice(2)[0];
    if (!urlArg) {
        console.error("Please provide a url in the form of https://www.patreon.com/NAME");
        return;
    }
    let url: Url;
    try {
        url = parse(urlArg);
    } catch (err) {
        console.error(`Please provide a valid URL`);
        return;
    }

    await getCampaignId(url);
}

main().catch((err) => console.error(err));
