# Classail Giảng viên

App iOS và Android để giảng viên chấm bài kiểm tra giấy: quét phiếu trắc nghiệm hàng loạt, giữ ảnh khi mất mạng, xem lại phiếu chưa chắc chắn, chụp và duyệt bài tự luận. Viết bằng Expo SDK 56 (React Native 0.85) và TypeScript.

App chỉ là giao diện. Chấm điểm, phân quyền và dữ liệu nằm ở API của repo [Classail/Classail](https://github.com/Classail/Classail).

## Bắt đầu

Cần Node 24 và pnpm 10.

```bash
pnpm install
cp .env.example .env   # điền địa chỉ API, Supabase URL và khoá công khai
pnpm start             # bấm w để xem nhanh trên trình duyệt
```

Camera và trình quét tài liệu cần bản dev build, không chạy trong Expo Go.

## Trước khi mở PR

```bash
pnpm check
pnpm run export
```

## Tài liệu

- [Hướng dẫn phát triển](docs/huong-dan-phat-trien.md): chạy trên máy thật, hợp đồng API, build và phát hành, hàng đợi ảnh, cấu trúc mã nguồn.
- [AGENTS.md](AGENTS.md): quy tắc cho người và AI agent.
- [Hướng dẫn cho giảng viên](https://github.com/Classail/Classail/blob/main/docs/operations/huong-dan-app-giang-vien.md), [BRD](https://github.com/Classail/Classail/blob/main/docs/brd/IAP_BRD_MVP_v1.0.md) và [quy trình git](https://github.com/Classail/Classail/blob/main/docs/git-workflow.md) ở repo chính.

Lịch sử trước 28/12/2026 lấy từ thư mục `apps/mobile` của repo chính; số PR trong các commit đó trỏ về repo chính.
