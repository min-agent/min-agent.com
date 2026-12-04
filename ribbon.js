// @ts-check
/**
 * The site ribbon.
 *
 * Pages carry no navigation markup. This script owns the links, builds the
 * ribbon, and inserts it as the first child of the body, so every page gets the
 * same navigation from a single script reference and no page has to describe a
 * link itself. A page that already ships a `header.ribbon` is left untouched,
 * which makes the script safe to include more than once.
 */
(() => {
  'use strict';

  /**
   * @typedef {{ label: string, href: string }} RibbonLink
   */

  /** @type {readonly RibbonLink[]} */
  const links = Object.freeze([
    { label: 'Docs', href: 'https://docs.min-agent.com' },
    { label: 'GitHub', href: 'https://github.com/min-agent' },
    { label: 'Contact', href: 'mailto:support@min-agent.com' },
  ]);

  const logo = Object.freeze({
    href: 'https://min-agent.com',
    src: 'https://min-agent.com/min_logo.png',
    alt: 'Min',
  });

  /**
   * Build the ribbon: the logo link, then the three navigation links.
   * @returns {HTMLElement}
   */
  function createRibbon() {
    const header = document.createElement('header');
    header.className = 'ribbon';

    const nav = document.createElement('nav');
    nav.setAttribute('aria-label', 'Site navigation');

    const home = document.createElement('a');
    home.href = logo.href;
    const image = document.createElement('img');
    image.src = logo.src;
    image.alt = logo.alt;
    home.append(image);

    const list = document.createElement('div');
    list.className = 'ribbon-links';
    for (const { label, href } of links) {
      const link = document.createElement('a');
      link.href = href;
      link.textContent = label;
      list.append(link);
    }

    nav.append(home, list);
    header.append(nav);
    return header;
  }

  /**
   * Insert the ribbon as the body's first child unless one is already present.
   * @returns {void}
   */
  function mountRibbon() {
    if (document.querySelector('header.ribbon') !== null) {
      return;
    }
    const body = document.body;
    if (body === null) {
      return;
    }
    body.insertBefore(createRibbon(), body.firstChild);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountRibbon, { once: true });
  } else {
    mountRibbon();
  }
})();
