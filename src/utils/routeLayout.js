/**
 * Determines which page chrome (hidden, internal dashboard, or public editorial)
 * applies to a given pathname for SmartHeader and SmartFooter.
 */

const HIDDEN_CHROME_PREFIXES = ['/sama-newsletter', '/sama-quarterly', '/onboarding'];

const EDITORIAL_ONLY_PREFIXES = [
  '/login',
  '/signup',
  '/ngoregistration',
  '/ngo-information',
  '/statutory-disclosures',
];

const DASHBOARD_PREFIXES = [
  '/dashboard',
  '/ops',
  '/ngo',
  '/corporate',
  '/corpretedb',
  '/donorcsr',
  '/pickup',
  '/pickup-request-by-donor',
  '/laptopinventory',
  '/laptop-tagging',
  '/laptop-stage',
  '/user-details',
  '/userdetails',
  '/data-assignment-form',
  '/documentupload',
  '/documentreupload',
  '/monthly-reporting',
  '/monthly-report',
  '/yearly-reporting',
  '/yearly-report',
  '/audit',
  '/afe',
  '/attentionneeded',
  '/ngoprofile',
  '/beneficiaryprofile',
  '/beneficiarydata',
  '/mouupload',
  '/question-selection',
  '/donormanager',
  '/preliminary',
  '/preliminary-distribution',
  '/submission-success',
  '/edit-user',
  '/edit-form',
  '/edit-yearly-form',
  '/laptop-with-issues',
];

/** Match on path-segment boundaries so '/ngo' does not match '/ngo-information'. */
function matchesSegmentPrefix(path, prefix) {
  return path === prefix || path.startsWith(`${prefix}/`);
}

export function getLayoutMode(pathname) {
  const path = (pathname || '').toLowerCase();

  if (HIDDEN_CHROME_PREFIXES.some((prefix) => matchesSegmentPrefix(path, prefix))) {
    return 'none';
  }

  if (DASHBOARD_PREFIXES.some((prefix) => matchesSegmentPrefix(path, prefix))) {
    return 'dashboard';
  }

  const isLoggedIn = typeof window !== 'undefined' && !!localStorage.getItem('isLoggedIn');
  const isEditorialOnly = EDITORIAL_ONLY_PREFIXES.some((prefix) =>
    matchesSegmentPrefix(path, prefix)
  );

  if (isLoggedIn && !isEditorialOnly) {
    return 'dashboard';
  }

  return 'editorial';
}
