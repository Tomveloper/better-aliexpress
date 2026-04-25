// ==UserScript==
// @name better aliexpress
// @namespace https://github.com/Tomveloper/better-aliexpress
// @match https://*.aliexpress.com/*
// @grant none
// @version 1.0
// @author tom
// @description 2/20/2025, 10:50:13 PM
// @homepageURL     https://github.com/Tomveloper/better-aliexpress
// @updateURL       https://raw.githubusercontent.com/Tomveloper/better-aliexpress/main/better-aliexpress.user.js
// @downloadURL     https://raw.githubusercontent.com/Tomveloper/better-aliexpress/main/better-aliexpress.user.js
// ==/UserScript==

(() => {

  const replaceBundles = () => {
    const items = document.querySelectorAll(`a[href*="/BundleDeal"]:not([data-bundle-button])`);
    for (const item of items) {

      // replace href
      item.setAttribute("data-bundle-item", true);

      const bundleURL = item.href;
      const itemId = (() => {

        const productIds = (new URL(bundleURL)).searchParams.get("productIds");
        const separator = productIds.indexOf(":");

        return productIds.slice(0, separator);

      })();

      item.href = `https://www.aliexpress.com/item/${itemId}.html`;

      for (const element of item.querySelectorAll("*")) {

        // make the "bundle deals" text a link to the bundle deals, so that you can still buy as a bundle
        if (/^bundle deal/i.test(element.innerHTML)) {

          const bundleButton = element;

          bundleButton.outerHTML = `<a href="${bundleURL}" data-bundle-button>` + bundleButton.outerHTML + `</a>`;

          break;
        }

      }

      // add "for bundle" to clarify that the price is only if you buy it as a bundle
      item.querySelector(`[style*="currency"]`).parentNode.parentNode.innerHTML += `<span style="margin-left: 4px;">For bundle</span>`;

    }

  }
  replaceBundles();

  const observer = new MutationObserver(replaceBundles);
  observer.observe(document, { childList: true, subtree: true, attributes: true, attributeFilter: ["href"] });
})();
