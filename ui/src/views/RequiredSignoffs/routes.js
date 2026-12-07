import lazy from '../../utils/lazy';

const ListSignoffs = lazy(() => import('./ListSignoffs'));
const ViewSignoff = lazy(() => import('./ViewSignoff'));

export default () => [
  {
    component: ViewSignoff,
    path: 'create',
    isNewSignoff: true,
  },
  {
    component: ViewSignoff,
    path: ':product/:channel?',
  },
  {
    component: ListSignoffs,
    path: '',
  },
];
