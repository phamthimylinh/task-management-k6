import { sleep } from 'k6';
import { SharedArray } from 'k6/data';
import { loadProfile } from '../profiles/load.js';
import { defaultThresholds } from '../thresholds/default.js';
import { loginFlow } from '../scenarios/login.js';

const users = new SharedArray('users', () => JSON.parse(open('../data/users.json')));

export const options = {
  ...loadProfile,
  thresholds: defaultThresholds,
};

export default function () {
  const user = users[(__VU - 1) % users.length];
  loginFlow(user);
  sleep(1);
}
