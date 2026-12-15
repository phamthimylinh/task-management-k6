// Cấu hình môi trường. Chạy với: k6 run -e ENV=local tests/smoke.test.js
// TODO: sửa các đường dẫn API cho đúng với dự án (xem trong tab Network của trình duyệt)
const envs = {
  local: {
    baseUrl: 'http://127.0.0.1:8000',
    loginPath: '/api/auth/login',   // TODO: API đăng nhập
    profilePath: '/api/profile',    // API cần đăng nhập
  },
  staging: {
    baseUrl: 'https://staging.example.com', // TODO
    loginPath: '/api/auth/login',
    profilePath: '/api/profile',
  },
};

export const config = envs[__ENV.ENV || 'local'];
