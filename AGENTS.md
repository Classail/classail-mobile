# Classail Giảng viên: quy tắc cho mọi agent

Nguồn quy tắc duy nhất của repo này cho Claude Code, Codex, Cursor và Antigravity. `.claude/CLAUDE.md` chỉ import file này.

## Dự án

- App Expo cho giảng viên chấm bài kiểm tra giấy. Đọc `docs/huong-dan-phat-trien.md` trước khi làm.
- API, BRD, ADR và tài liệu nghiệp vụ ở repo chính `Classail/Classail`. Dẫn mã BR, RB, NFR trong `docs/brd/IAP_BRD_MVP_v1.0.md` của repo đó khi giải thích quyết định.

## Quy tắc bắt buộc

- Nghiệp vụ, chấm điểm và kiểm tra quyền nằm ở API. App không đọc ghi database; Supabase trong app chỉ dùng để đăng nhập.
- Không sửa tay `vendor/contracts`. Đổi request/response thì sửa ở repo chính, merge và lên staging trước, rồi `pnpm contracts:sync`.
- Chỉ khoá công khai được vào app: mọi biến `EXPO_PUBLIC_*` nằm lộ trong tệp cài đặt. Không commit `.env`, khoá `sb_secret_…`, khoá ký app hay token.
- Không ghi họ tên, MSSV hay nội dung bài làm vào log, Sentry hoặc bộ nhớ đệm trên máy. Sự kiện Sentry đi qua `src/lib/scrub.ts`.
- Ảnh đã chụp không được mất: sửa `src/scan` phải giữ thứ tự ghi `queue.json` trước, tải lên sau, và có test.
- Thêm thư viện bằng `npx expo install` để đúng phiên bản của SDK. Thư viện có mã native thì tăng `version` trong `app.json` và build lại, không phát OTA.
- `react`, `react-dom`, `react-test-renderer` phải đúng phiên bản SDK yêu cầu (hiện là 19.2.3); lệch thì React Native báo lỗi khi mở app.
- Dữ liệu mẫu và test chỉ dùng HCMUS: email `@hcmus.edu.vn`, mã môn `CSC…`.
- Tài liệu, chú thích và chữ hiển thị viết tiếng Việt; tên biến, hàm, tệp viết tiếng Anh.

## Git và Jira

- Theo `docs/git-workflow.md` của repo chính: dự án Jira `SCRUM`, nhánh `feat/SCRUM-123-mo-ta`, tiêu đề PR theo Conventional Commits có `[SCRUM-123]`. Chỉ key trong tiêu đề PR quyết định task nào chuyển trạng thái; mô tả và commit không ghi key của task khác.
- Không push thẳng `main`; merge bằng Squash and merge khi CI xanh.
- Agent không commit, push hay mở PR khi người dùng chưa yêu cầu; không bật auto-merge, không bỏ qua hook, không sửa ruleset.
- PR đổi giao diện gắn nhãn `needs-owner-review`, đính ảnh và chờ chủ dự án. PR còn lại agent tự review rồi merge (mục 7 của `docs/git-workflow.md`).
- Không ghi công agent trong commit hay mô tả PR. CI chặn PR vi phạm.

## Lệnh

- `pnpm start`, `pnpm web`, `pnpm ios`, `pnpm android`
- `pnpm check` (format, lint, typecheck, test, contracts), `pnpm run export` (đóng gói thử)
