import lazy from '../../utils/lazy';

const ListReleases = lazy(() => import('./ListReleases'));
const ListReleaseRevisionsV2 = lazy(() => import('./ListReleaseRevisionsV2'));
const ListReleaseRevisions = lazy(() => import('./ListReleaseRevisions'));
const Release = lazy(() => import('./Release'));
const ReleaseV2 = lazy(() => import('./ReleaseV2'));

export default () => [
  {
    component: ReleaseV2,
    path: 'create/v2',
    isNewRelease: true,
  },
  {
    component: ListReleaseRevisionsV2,
    path: ':releaseName/revisions/v2',
  },
  {
    component: ListReleaseRevisions,
    path: ':releaseName/revisions',
  },
  {
    component: ReleaseV2,
    path: ':releaseName/v2',
  },
  {
    component: Release,
    path: ':releaseName',
  },
  {
    component: ListReleases,
    path: '',
  },
];
