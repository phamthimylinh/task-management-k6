import http from 'k6/http';
import { check } from 'k6';
import { config } from '../config/index.js';
import { login } from '../lib/auth.js';

// Luồng: đăng nhập, rồi dùng token gọi một API cần đăng nhập
export function loginFlow(user) {
  const token = login(user);
  if (!token) return;

  const res = http.get(`${config.baseUrl}${config.profilePath}`, {
    headers: { Authorization: `Bearer ${token}` }, // TODO: đổi nếu dự án dùng cookie
    tags: { name: 'profile' },
  });

  check(res, { 'api cần đăng nhập: status 200': (r) => r.status === 200 });
}
