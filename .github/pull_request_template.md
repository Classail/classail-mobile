<!--
Tiêu đề PR theo Conventional Commits, có key Jira: <loại>(<phạm vi>): <mô tả> [SCRUM-số]
Mô tả và commit không ghi key của task khác (CI chặn). Quy ước: docs/git-workflow.md ở repo Classail/Classail.
-->

## Mục đích

## Thay đổi chính

-

## Cách kiểm tra

<!-- Lệnh đã chạy, máy và bản build đã thử. Đổi giao diện thì đính ảnh. -->

- [ ] `pnpm check`
- [ ] `pnpm run export`

## Checklist

- [ ] Sửa lỗi: có test tái hiện lỗi
- [ ] Đổi thư viện native, quyền hoặc `app.json`: đã tăng `version`
- [ ] Cần API mới: API đã merge và lên staging, đã `pnpm contracts:sync`
- [ ] Không có `.env`, token hay dữ liệu sinh viên trong code, log, ảnh chụp
