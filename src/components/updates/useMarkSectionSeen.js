import { useEffect } from 'react';

export const STUDENT_UPDATE_ROUTES = [
  { path: '/worksheets', type: 'worksheet' },
  { path: '/unit-tests', type: 'unitTest' },
  { path: '/cets', type: 'cet' },
  { path: '/assessments', type: 'assessment' },
  { path: '/dpps', type: 'dpp' },
  { path: '/quizzes', type: 'quiz' },
  { path: '/slip-tests', type: 'slipTest' },
];

export const EDUCATOR_UPDATE_ROUTES = [
  { path: '/educator/worksheets', type: 'worksheet' },
  { path: '/educator/unit-tests', type: 'unitTest' },
  { path: '/educator/cets', type: 'cet' },
  { path: '/educator/assessments', type: 'assessment' },
  { path: '/educator/dpps', type: 'dpp' },
  { path: '/educator/quizzes', type: 'quiz' },
  { path: '/educator/slip-tests', type: 'slipTest' },
];

export function useMarkSectionSeen(pathname, api, routes) {
  useEffect(() => {
    const match = routes.find(
      (route) => pathname === route.path || pathname.startsWith(`${route.path}/`)
    );
    if (!match) return undefined;
    api.markUpdatesSeen({ contentType: match.type }).catch(() => {});
    return undefined;
  }, [pathname, api, routes]);
}
