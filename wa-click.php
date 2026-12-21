<?php
// WhatsApp click counter for brandscalinghacks.com.
// POST (sent by the click listener in index.html): adds one click for today and for the page it came from.
// GET with ?key=...: shows the report. Stores a date, a page path and a count. No names, numbers, IPs or cookies.

declare(strict_types=1);

const VIEW_KEY_SHA256 = '9ac632b923c2d1324c335f337ba1603c232308c79d4f635657f5f7f405240628';
const REPORT_TZ = 'America/New_York';

header('Cache-Control: no-store');
header('X-Robots-Tag: noindex, nofollow');

function data_dir(): string {
  // Preferred: a folder above the web root, so the file is never public and a new deploy cannot remove it
  $root = rtrim((string)($_SERVER['DOCUMENT_ROOT'] ?? __DIR__), '/');
  $outside = dirname($root) . '/bsh-data';
  if (is_dir($outside) || @mkdir($outside, 0755, true)) { if (is_writable($outside)) return $outside; }
  $inside = __DIR__ . '/.wa-data';
  if (!is_dir($inside)) { @mkdir($inside, 0755, true); }
  if (!is_file($inside . '/.htaccess')) { @file_put_contents($inside . '/.htaccess', "Require all denied\n"); }
  return $inside;
}

function with_data(callable $fn, bool $write) {
  $file = data_dir() . '/wa-clicks.json';
  $fh = @fopen($file, 'c+');
  if (!$fh) return null;
  flock($fh, $write ? LOCK_EX : LOCK_SH);
  $raw = stream_get_contents($fh);
  $data = json_decode($raw ?: '', true);
  if (!is_array($data)) $data = ['total' => 0, 'since' => null, 'days' => [], 'recent' => []];
  $out = $fn($data);
  if ($write) {
    ftruncate($fh, 0); rewind($fh);
    fwrite($fh, json_encode($data, JSON_UNESCAPED_SLASHES));
    fflush($fh);
  }
  flock($fh, LOCK_UN); fclose($fh);
  return $out;
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$now = new DateTimeImmutable('now', new DateTimeZone(REPORT_TZ));
$today = $now->format('Y-m-d');

if ($method === 'POST') {
  http_response_code(204);
  $ua = (string)($_SERVER['HTTP_USER_AGENT'] ?? '');
  if ($ua === '' || preg_match('/bot|crawl|spider|slurp|headless|lighthouse|preview|monitor|curl|wget|python|scrapy/i', $ua)) exit;
  // Only clicks made on this site
  $from = (string)($_SERVER['HTTP_ORIGIN'] ?? $_SERVER['HTTP_REFERER'] ?? '');
  $host = strtolower((string)parse_url($from, PHP_URL_HOST));
  if ($host !== 'www.brandscalinghacks.com' && $host !== 'brandscalinghacks.com') exit;
  $body = json_decode((string)file_get_contents('php://input', false, null, 0, 2000), true);
  $path = is_array($body) ? (string)($body['p'] ?? '') : '';
  if (!preg_match('#^/[A-Za-z0-9\-_/.]{0,160}$#', $path)) exit;
  $path = $path === '/' ? '/' : rtrim($path, '/');
  // A double tap or a reload loop from one visitor counts once per 10 seconds. The visitor key is a hash that changes daily.
  $visitor = substr(hash('sha256', $today . '|' . ($_SERVER['REMOTE_ADDR'] ?? '') . '|' . $ua), 0, 16);
  with_data(function (array &$d) use ($today, $path, $visitor) {
    $t = time();
    foreach ($d['recent'] as $k => $ts) { if ($t - $ts > 10) unset($d['recent'][$k]); }
    if (isset($d['recent'][$visitor])) return;
    $d['recent'][$visitor] = $t;
    if (empty($d['since'])) $d['since'] = $today;
    $d['total'] = (int)$d['total'] + 1;
    if (!isset($d['days'][$today])) $d['days'][$today] = ['total' => 0, 'pages' => []];
    $d['days'][$today]['total']++;
    $d['days'][$today]['pages'][$path] = (int)($d['days'][$today]['pages'][$path] ?? 0) + 1;
  }, true);
  exit;
}

// Report
$key = (string)($_GET['key'] ?? '');
if ($method !== 'GET' || $key === '' || !hash_equals(VIEW_KEY_SHA256, hash('sha256', $key))) {
  http_response_code(404);
  header('Content-Type: text/plain; charset=utf-8');
  echo "Not found\n";
  exit;
}

$data = with_data(function (array &$d) { return $d; }, false) ?? ['total' => 0, 'since' => null, 'days' => []];
$days = $data['days'] ?? [];
krsort($days);
$sum = function (int $n) use ($days, $now): int {
  $from = $now->modify('-' . ($n - 1) . ' days')->format('Y-m-d');
  $t = 0; foreach ($days as $date => $row) { if ($date >= $from) $t += (int)$row['total']; }
  return $t;
};
$pages30 = [];
$from30 = $now->modify('-29 days')->format('Y-m-d');
foreach ($days as $date => $row) {
  if ($date < $from30) continue;
  foreach (($row['pages'] ?? []) as $p => $n) { $pages30[$p] = ($pages30[$p] ?? 0) + (int)$n; }
}
arsort($pages30);
$e = fn($s) => htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8');
header('Content-Type: text/html; charset=utf-8');
?><!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow">
<title>WhatsApp clicks</title>
<style>
body{margin:0;background:#0b0b10;color:#e2e8f0;font:16px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}
main{max-width:860px;margin:0 auto;padding:28px 16px 60px}
h1{font-size:26px;margin:0 0 4px}h2{font-size:18px;margin:34px 0 10px}
.sub{color:#94a3b8;font-size:14px;margin:0 0 22px}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px}
.tile{background:#111116;border:1px solid #23232e;border-radius:14px;padding:16px}
.tile b{display:block;font-size:32px;color:#25d366;line-height:1.1}.tile span{color:#94a3b8;font-size:13.5px}
.wrap{overflow-x:auto}table{width:100%;border-collapse:collapse;font-size:14.5px}
th,td{text-align:left;padding:9px 10px;border-bottom:1px solid #1e1e28}th{color:#94a3b8;font-weight:600}
td.n,th.n{text-align:right;font-variant-numeric:tabular-nums}td a{color:#ff7043;text-decoration:none;word-break:break-all}
.empty{color:#94a3b8}
</style></head><body><main>
<h1>WhatsApp clicks</h1>
<p class="sub">Clicks on any WhatsApp button or link on brandscalinghacks.com<?= !empty($data['since']) ? ', counted since ' . $e($data['since']) : '' ?>. Days follow New York time. Updated <?= $e($now->format('j M Y, H:i')) ?>.</p>
<div class="tiles">
<div class="tile"><b><?= (int)($days[$today]['total'] ?? 0) ?></b><span>Today</span></div>
<div class="tile"><b><?= $sum(7) ?></b><span>Last 7 days</span></div>
<div class="tile"><b><?= $sum(30) ?></b><span>Last 30 days</span></div>
<div class="tile"><b><?= (int)($data['total'] ?? 0) ?></b><span>All time</span></div>
</div>
<h2>Pages people clicked from, last 30 days</h2>
<?php if (!$pages30): ?><p class="empty">No clicks counted yet.</p><?php else: ?>
<div class="wrap"><table><tr><th>Page</th><th class="n">Clicks</th></tr>
<?php foreach (array_slice($pages30, 0, 50, true) as $p => $n): ?>
<tr><td><a href="<?= $e($p) ?>"><?= $e($p) ?></a></td><td class="n"><?= (int)$n ?></td></tr>
<?php endforeach; ?></table></div><?php endif; ?>
<h2>Clicks by day</h2>
<?php if (!$days): ?><p class="empty">No clicks counted yet.</p><?php else: ?>
<div class="wrap"><table><tr><th>Date</th><th class="n">Clicks</th><th>Top page</th></tr>
<?php foreach (array_slice($days, 0, 90, true) as $date => $row): $pg = $row['pages'] ?? []; arsort($pg); $top = array_key_first($pg); ?>
<tr><td><?= $e($date) ?></td><td class="n"><?= (int)$row['total'] ?></td><td><?= $top !== null ? $e($top) . ' (' . (int)$pg[$top] . ')' : '' ?></td></tr>
<?php endforeach; ?></table></div><?php endif; ?>
</main></body></html>
