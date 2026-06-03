// Simple browser-side checks for the She Can Foundation site.
// Run this in the browser console on index.html, or load it as a script on the page.

const REQUIRED_SELECTORS = [
  'header.site-header',
  '#home.hero',
  '#about.about',
  '#impact-image.image-banner',
  'footer.site-footer',
  '[data-modal]',
  '[data-open-modal]'
];

function waitForSelector(selector, timeoutMs = 5000) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(selector);
    if (existing) {
      resolve(existing);
      return;
    }

    const observer = new MutationObserver(() => {
      const found = document.querySelector(selector);
      if (found) {
        observer.disconnect();
        clearTimeout(timerId);
        resolve(found);
      }
    });

    observer.observe(document.documentElement, { childList: true, subtree: true });

    const timerId = window.setTimeout(() => {
      observer.disconnect();
      reject(new Error(`Timed out waiting for ${selector}`));
    }, timeoutMs);
  });
}

async function testRequiredSections() {
  const results = [];

  for (const selector of REQUIRED_SELECTORS) {
    try {
      await waitForSelector(selector);
      results.push({ selector, pass: true });
      console.log(`PASS: Found ${selector}`);
    } catch (error) {
      results.push({ selector, pass: false, error: error.message });
      console.error(`FAIL: Missing ${selector}`, error);
    }
  }

  return results;
}

async function testVolunteerModal() {
  const button = await waitForSelector('[data-open-modal]');
  const modal = await waitForSelector('[data-modal]');

  button.click();
  await new Promise((resolve) => window.setTimeout(resolve, 50));

  const isVisible = modal && !modal.hidden && getComputedStyle(modal).display !== 'none';
  if (isVisible) {
    console.log('PASS: Volunteer modal opened successfully');
  } else {
    console.error('FAIL: Volunteer modal did not open');
  }

  const closeButton = modal?.querySelector('[data-close-modal]');
  closeButton?.click();

  return isVisible;
}

function loadAxe() {
  return new Promise((resolve, reject) => {
    if (window.axe) {
      resolve(window.axe);
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/axe-core/4.10.0/axe.min.js';
    script.crossOrigin = 'anonymous';
    script.onload = () => resolve(window.axe);
    script.onerror = () => reject(new Error('Unable to load axe-core from CDN'));
    document.head.appendChild(script);
  });
}

async function logAccessibilityIssues() {
  try {
    const axe = await loadAxe();
    const results = await axe.run(document, {
      runOnly: {
        type: 'tag',
        values: ['wcag2a', 'wcag2aa']
      }
    });

    if (results.violations.length === 0) {
      console.log('PASS: No axe-core accessibility violations found');
      return results;
    }

    console.warn(`A11Y: Found ${results.violations.length} issue(s)`);
    results.violations.forEach((violation) => {
      console.group(`Violation: ${violation.id} - ${violation.help}`);
      console.log(violation.description);
      console.log('Help:', violation.helpUrl);
      violation.nodes.forEach((node) => {
        console.log('Target:', node.target.join(', '));
        console.log('Summary:', node.failureSummary);
      });
      console.groupEnd();
    });

    return results;
  } catch (error) {
    console.error('A11Y: Unable to run axe-core audit', error);
    return null;
  }
}

async function runAllTests() {
  console.log('Running She Can Foundation checks...');
  const sectionResults = await testRequiredSections();
  const modalResult = await testVolunteerModal();
  const axeResults = await logAccessibilityIssues();

  return {
    sectionResults,
    modalResult,
    axeResults
  };
}

window.SheCanTests = {
  waitForSelector,
  testRequiredSections,
  testVolunteerModal,
  logAccessibilityIssues,
  runAllTests
};

console.log('She Can Foundation test helpers loaded. Run SheCanTests.runAllTests() in the console.');
