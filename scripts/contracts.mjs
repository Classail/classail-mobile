// Chép hợp đồng API (@classail/contracts) từ repo Classail/Classail vào vendor/contracts, ghim theo một commit.
//
//   pnpm contracts:sync            lấy bản mới nhất trên main của repo chính
//   pnpm contracts:sync <commit>   lấy bản ở một commit (đủ 40 ký tự)
//   pnpm contracts:check           so vendor/contracts với commit đã ghim, lệch thì lỗi (CI chạy)
//
// Không sửa tay vendor/contracts: đổi hợp đồng ở repo chính, merge xong rồi sync về đây.
import { execFileSync } from 'node:child_process';
import {
  cpSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = 'https://github.com/Classail/Classail.git';
const SOURCE = 'libs/shared/contracts/src';
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const VENDOR = join(ROOT, 'vendor/contracts');
const LOCK = join(VENDOR, 'contracts.lock.json');

/** Tải thư mục nguồn ở một commit hoặc nhánh, bỏ tệp test. */
function download(ref, work) {
  const git = (...args) =>
    execFileSync('git', ['-C', work, ...args], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'inherit'],
    }).trim();
  git('init', '--quiet');
  git('fetch', '--quiet', '--depth=1', '--filter=blob:none', REPO, ref);
  const commit = git('rev-parse', 'FETCH_HEAD');
  git('remote', 'add', 'origin', REPO);
  git('config', 'remote.origin.promisor', 'true');
  git('checkout', '--quiet', commit, '--', SOURCE);
  const dir = join(work, SOURCE);
  for (const file of files(dir)) {
    if (/\.spec\.ts$/.test(file)) rmSync(join(dir, file));
  }
  return { commit, dir };
}

function files(dir) {
  return readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) =>
      join(entry.parentPath, entry.name)
        .slice(dir.length + 1)
        .replaceAll('\\', '/'),
    )
    .sort();
}

function differences(expected, actual) {
  const a = files(expected);
  const b = files(actual);
  return [...new Set([...a, ...b])].filter(
    (file) =>
      !a.includes(file) ||
      !b.includes(file) ||
      readFileSync(join(expected, file), 'utf8') !==
        readFileSync(join(actual, file), 'utf8'),
  );
}

const [command, ref] = process.argv.slice(2);
if (ref && !/^[0-9a-f]{40}$/.test(ref)) {
  console.error('Commit phải đủ 40 ký tự.');
  process.exit(1);
}
const work = mkdtempSync(join(tmpdir(), 'contracts-'));
try {
  if (command === 'sync') {
    const { commit, dir } = download(ref ?? 'main', work);
    rmSync(VENDOR, { recursive: true, force: true });
    mkdirSync(VENDOR, { recursive: true });
    cpSync(dir, join(VENDOR, 'src'), { recursive: true });
    const lock = { repository: REPO, path: SOURCE, commit };
    writeFileSync(LOCK, `${JSON.stringify(lock, null, 2)}\n`);
    console.log(`Đã chép hợp đồng ở commit ${commit}.`);
  } else if (command === 'check') {
    const { commit } = JSON.parse(readFileSync(LOCK, 'utf8'));
    const { dir } = download(commit, work);
    const changed = differences(dir, join(VENDOR, 'src'));
    if (changed.length > 0) {
      console.error(
        `vendor/contracts lệch với commit ${commit}: ${changed.join(', ')}.\nKhông sửa tay thư mục này; chạy pnpm contracts:sync.`,
      );
      process.exitCode = 1;
    } else {
      console.log(`vendor/contracts khớp commit ${commit}.`);
    }
  } else {
    console.error('Dùng: node scripts/contracts.mjs sync [commit] | check');
    process.exitCode = 1;
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}
