// @ts-check

const pageMenuId = "chromeExtSteamPriceHistory";
const linkMenuId = "chromeExtSteamPriceHistoryLink";

const steamUrlPatterns = [
  "https://store.steampowered.com/app/*",
  "https://store.steampowered.com/bundle/*",
];

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: pageMenuId,
    title: "価格の履歴を見る",
    contexts: ["page"],
    documentUrlPatterns: steamUrlPatterns,
  });

  chrome.contextMenus.create({
    id: linkMenuId,
    title: "価格の履歴を見る",
    contexts: ["link"],
    targetUrlPatterns: steamUrlPatterns,
  });
});

chrome.contextMenus.onClicked.addListener((info, _tab) => {
  // Chrome はリンク上では "page" コンテキストのメニューを出さないため、
  // linkUrl があればリンク用メニュー、なければページ用メニューからのクリックと判断できる
  const { pathname } = new URL(info.linkUrl ?? info.pageUrl);

  const appRegexp = /^\/app\/(?<appId>\d+)(?:\/|$)/;
  const appId = pathname.match(appRegexp)?.groups?.appId;
  if (appId) {
    const url = `https://steamdb.info/app/${appId}/#pricehistory`;
    chrome.tabs.create({ url });
    return;
  }

  const bundleRegexp = /^\/bundle\/(?<bundleId>\d+)(?:\/|$)/;
  const bundleId = pathname.match(bundleRegexp)?.groups?.bundleId;
  if (bundleId) {
    const url = `https://steamdb.info/bundle/${bundleId}/#pricehistory`;
    chrome.tabs.create({ url });
  }
});
