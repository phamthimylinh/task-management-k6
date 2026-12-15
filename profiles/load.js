// Mức tải nhẹ để đo mốc ban đầu. Trên localhost nên giữ số người dùng nhỏ.
export const loadProfile = {
  stages: [
    { duration: '30s', target: 10 }, // tăng dần lên 10 người dùng
    { duration: '2m', target: 10 },  // giữ 10 người trong 2 phút
    { duration: '30s', target: 0 },  // giảm về 0
  ],
};
