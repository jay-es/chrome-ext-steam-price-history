// @ts-check

const id = "chromeExtSteamPriceHistory";

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id,
    title: "価格の履歴を見る",
    contexts: ["page"],
    documentUrlPatterns: [
      "https://store.steampowered.com/app/*",
      "https://store.steampowered.com/bundle/*",
    ],
  });
});

chrome.contextMenus.onClicked.addListener((info, _tab) => {
  if (info.menuItemId === id) {
    const { pathname } = new URL(info.pageUrl);

    const appRegexp = /^\/app\/(?<appId>\d+)\//;
    const appId = pathname.match(appRegexp)?.groups?.appId;
    if (appId) {
      const url = `https://steamdb.info/app/${appId}/#pricehistory`;
      chrome.tabs.create({ url });
      return;
    }

    const bundleRegexp = /^\/bundle\/(?<bundleId>\d+)\//;
    const bundleId = pathname.match(bundleRegexp)?.groups?.bundleId;
    if (bundleId) {
      const url = `https://steamdb.info/bundle/${bundleId}/#pricehistory`;
      chrome.tabs.create({ url });
    }
  }
});
