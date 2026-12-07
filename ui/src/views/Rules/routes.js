import lazy from '../../utils/lazy';

const ListRules = lazy(() => import('./ListRules'));
const ListRuleRevisions = lazy(() => import('./ListRuleRevisions'));
const Rule = lazy(() => import('./Rule'));

export default () => [
  {
    component: Rule,
    path: 'create/:scId',
    isNewRule: true,
  },
  {
    component: Rule,
    path: 'create',
    isNewRule: true,
  },
  {
    component: Rule,
    path: 'duplicate/scId/:scId',
    isNewRule: true,
  },
  {
    component: Rule,
    path: 'duplicate/ruleId/:ruleId',
    isNewRule: true,
  },
  {
    component: ListRuleRevisions,
    path: ':ruleId/revisions',
  },
  {
    component: Rule,
    path: ':ruleId',
  },
  {
    component: ListRules,
    path: '',
  },
];
