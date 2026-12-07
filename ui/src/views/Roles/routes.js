import lazy from '../../utils/lazy';

const ListRoles = lazy(() => import('./ListRoles'));

export default () => [
  {
    component: ListRoles,
    path: '',
  },
];
