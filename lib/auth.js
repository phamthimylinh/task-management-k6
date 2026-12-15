import http from 'k6/http';
import { check } from 'k6';
import { config } from '../config/index.js';

// Đăng nhập và trả về token
export function login(user) {
  const res = http.post(
    `${config.baseUrl}${config.loginPath}`,
    JSON.stringify({ email: user.email, password: user.password }),
    { headers: { 'Content-Type': 'application/json' }, tags: { name: 'login' } }
  );

  check(res, { 'đăng nhập: status 200': (r) => r.status === 200 });

  // TODO: đổi 'token' theo vị trí token trong response, ví dụ 'data.accessToken'
  return res.json('token');
}
