// Ngưỡng đạt/trượt dùng chung cho mọi bài test
export const defaultThresholds = {
  http_req_failed: ['rate<0.01'],     // lỗi dưới 1%
  http_req_duration: ['p(95)<1000'],  // 95% request dưới 1 giây
  checks: ['rate>0.99'],
};
