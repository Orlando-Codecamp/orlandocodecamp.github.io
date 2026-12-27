/**
 * Orlando Code Camp - Sponsor pricing windows and deadlines
 *
 * The site is only rebuilt when something is pushed, so the states rendered into
 * /become-a-sponsor/ go stale. This sets them again for today's date in Eastern time.
 * The dates and badge texts come from data attributes that become-a-sponsor.md renders
 * from the same values its own conditions use. If anything needed is missing or
 * malformed, the page keeps its build-time states.
 */

(function() {
  'use strict';

  // ISO dates (YYYY-MM-DD) sort the same as text and as dates, so they are compared as text.
  function isIsoDate(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    // The round trip rejects days that do not exist, such as February 30.
    const date = new Date(value + 'T00:00:00Z');
    return !isNaN(date) && date.toISOString().slice(0, 10) === value;
  }

  function easternToday() {
    try {
      const parts = {};
      new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/New_York',
        year: 'numeric', month: '2-digit', day: '2-digit',
      }).formatToParts(new Date()).forEach(function(part) {
        parts[part.type] = part.value;
      });
      const today = parts.year + '-' + parts.month + '-' + parts.day;
      return isIsoDate(today) ? today : null;
    } catch (error) {
      return null; // No Intl time zone support.
    }
  }

  // ?today=YYYY-MM-DD previews another date, on a locally served site only. On the public
  // host it would let anyone share a link that shows a lapsed discount as current.
  function localPreviewDate() {
    const host = window.location.hostname;
    if (host !== 'localhost' && host !== '127.0.0.1') return null;
    const value = new URLSearchParams(window.location.search).get('today');
    return value !== null && isIsoDate(value) ? value : null;
  }

  // A new badge goes at badgePosition relative to the anchor. Returns null when the
  // element has no anchor or its data attributes cannot be used.
  function readEntry(element, classPrefix, anchorSelector, badgePosition) {
    const anchor = element.querySelector(anchorSelector);
    const activeFrom = element.getAttribute('data-active-from');
    const expiredFrom = element.getAttribute('data-expired-from');
    const activeText = element.getAttribute('data-badge-active');
    const expiredText = element.getAttribute('data-badge-expired');

    if (!anchor) return null;
    if (activeFrom !== null && !isIsoDate(activeFrom)) return null;
    if (expiredFrom === null || !isIsoDate(expiredFrom)) return null;
    if (!activeText || !expiredText) return null;

    return {
      element: element,
      classPrefix: classPrefix,
      anchor: anchor,
      badgePosition: badgePosition,
      activeFrom: activeFrom,
      expiredFrom: expiredFrom,
      badgeTexts: {
        upcoming: element.getAttribute('data-badge-upcoming'),
        active: activeText,
        expired: expiredText,
      },
    };
  }

  function stateOn(today, entry) {
    if (today >= entry.expiredFrom) return 'expired';
    if (entry.activeFrom === null || today >= entry.activeFrom) return 'active';
    return 'upcoming';
  }

  function render(entry, state) {
    const element = entry.element;
    ['active', 'expired'].forEach(function(name) {
      element.classList.toggle(entry.classPrefix + name, name === state);
    });

    const text = entry.badgeTexts[state];
    let badge = element.querySelector('.discount-badge');
    if (!text) {
      if (badge) badge.remove();
      return;
    }
    if (!badge) {
      badge = document.createElement('span');
      entry.anchor.insertAdjacentElement(entry.badgePosition, badge);
    }
    badge.className = state === 'upcoming' ? 'discount-badge' : 'discount-badge ' + state;
    badge.textContent = text;
  }

  const actualToday = easternToday();
  if (!actualToday) return;
  const today = localPreviewDate() || actualToday;

  const entries = [];
  document.querySelectorAll('.pricing-row').forEach(function(row) {
    entries.push(readEntry(row, 'discount-', '.pricing-terms', 'beforebegin'));
  });
  document.querySelectorAll('.deadline-item').forEach(function(item) {
    entries.push(readEntry(item, 'deadline-', '.deadline-info', 'afterend'));
  });

  // All or nothing, so one bad attribute cannot leave a mix of build-time and current states.
  if (entries.includes(null)) return;

  entries.forEach(function(entry) {
    render(entry, stateOn(today, entry));
  });
})();
