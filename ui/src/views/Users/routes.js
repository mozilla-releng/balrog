import lazy from '../../utils/lazy';

const ListUsers = lazy(() => import('./ListUsers'));
const ViewUser = lazy(() => import('./ViewUser'));

export default () => [
  {
    component: ViewUser,
    path: 'create',
    isNewUser: true,
  },
  {
    component: ViewUser,
    path: ':username',
  },
  {
    component: ListUsers,
    path: '',
  },
];
