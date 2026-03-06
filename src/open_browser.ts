import puppeteer from "puppeteer";
import { logRequests } from "./util-puppeteer";
import { connect } from "puppeteer-real-browser";

async function getPatreonCookies() {
    const { browser, page } = await connect({
        headless: false,
        args: ["--user-data-dir=./user_data"],
        customConfig: {},
        turnstile: true,
        connectOption: {},
        disableXvfb: false,
    });
    try {
        await page.goto("https://www.patreon.com/noclip/", { waitUntil: "networkidle2" });

        const client = await page.target().createCDPSession();
        const cookies = (await client.send("Network.getAllCookies")).cookies;
        return cookies;
    } finally {
        try {
            browser!.close();
        } catch (err) {}
    }
}

async function visitPatreon() {
    const { browser, page } = await connect({
        headless: false,
        args: ["--user-data-dir=./user_data"],
        customConfig: {},
        turnstile: true,
        connectOption: {},
        disableXvfb: false,
    });

    logRequests(page);
    await page.goto("https://www.patreon.com/noclip/");
}

(async () => {
    const args = process.argv.slice(2);
    const check = args.includes("--check-cookies");

    if (check) {
        console.log("Patreon session cookie:");
        const cookies = await getPatreonCookies();
        const sessionId = cookies.find((ea: puppeteer.Protocol.Network.Cookie) => ea.name === "session_id");
        console.log(sessionId);
    } else {
        await visitPatreon();
    }
})()
    .then(() => console.log("done"))
    .catch((err) => console.error(err));
