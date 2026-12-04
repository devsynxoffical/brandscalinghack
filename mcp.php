<?php
// Brand Scaling MCP server (Streamable HTTP transport, stateless, JSON responses).
// Endpoint: https://www.brandscalinghacks.com/mcp  (rewritten to this file by .htaccess)
// Card:     https://www.brandscalinghacks.com/.well-known/mcp/server-card.json
// Read-only: every tool answers from the site's published data (agent/site-data.json, built with the site)
// or runs the same formula as the site's calculators. No tool writes, sends, books or stores anything.

declare(strict_types=1);

if (!function_exists('array_is_list')) {
  function array_is_list(array $a): bool { $i = 0; foreach ($a as $k => $_) { if ($k !== $i++) return false; } return true; }
}

const SERVER_NAME = 'brandscalinghacks';
const SERVER_TITLE = 'Brand Scaling';
const SERVER_VERSION = '1.0.0';
const SUPPORTED_VERSIONS = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept, Mcp-Session-Id, MCP-Protocol-Version, Last-Event-ID');
header('Access-Control-Expose-Headers: Mcp-Session-Id, MCP-Protocol-Version');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'OPTIONS') { http_response_code(204); exit; }
if ($method !== 'POST') {
  // No server-initiated SSE stream: this server only answers requests
  http_response_code(405);
  header('Allow: POST, OPTIONS');
  header('Content-Type: application/json');
  echo json_encode(['error' => 'Use POST with a JSON-RPC 2.0 message. Server card: /.well-known/mcp/server-card.json']);
  exit;
}

$raw = file_get_contents('php://input', false, null, 0, 65536);
$msg = json_decode((string) $raw, true);
if (!is_array($msg)) { reply(rpcError(null, -32700, 'Parse error')); }

function data(): array {
  static $d = null;
  if ($d === null) {
    $json = @file_get_contents(__DIR__ . '/agent/site-data.json');
    $d = $json ? (json_decode($json, true) ?: []) : [];
  }
  return $d;
}

function reply($payload): void {
  header('Content-Type: application/json');
  echo json_encode($payload, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
  exit;
}

function rpcError($id, int $code, string $message): array {
  return ['jsonrpc' => '2.0', 'id' => $id, 'error' => ['code' => $code, 'message' => $message]];
}

function textResult($value, bool $isError = false): array {
  $t = is_string($value) ? $value : json_encode($value, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
  return ['content' => [['type' => 'text', 'text' => $t]], 'isError' => $isError];
}

function tools(): array {
  $ro = ['readOnlyHint' => true, 'destructiveHint' => false, 'idempotentHint' => true, 'openWorldHint' => false];
  $empty = ['type' => 'object', 'properties' => new stdClass(), 'additionalProperties' => false];
  return [
    ['name' => 'get_business_info', 'title' => 'Business info', 'description' => 'Facts about Brand Scaling, a New York DTC marketing and ecommerce growth agency: what it does, who it is for, how pricing works, address, email, phone and the booking link.', 'inputSchema' => $empty, 'annotations' => $ro],
    ['name' => 'list_services', 'title' => 'List services', 'description' => 'List the ecommerce marketing services Brand Scaling offers, each with a one-line description and its page URL. Optionally filter by a word such as "shopify" or "tiktok".', 'inputSchema' => ['type' => 'object', 'properties' => ['filter' => ['type' => 'string', 'description' => 'Optional word to filter by.']], 'additionalProperties' => false], 'annotations' => $ro],
    ['name' => 'find_case_studies', 'title' => 'Find case studies', 'description' => 'Find Brand Scaling case studies with published results (revenue, ROAS, niche, URL). Optionally filter by niche, such as "skincare" or "dropshipping".', 'inputSchema' => ['type' => 'object', 'properties' => ['niche' => ['type' => 'string'], 'limit' => ['type' => 'integer', 'minimum' => 1, 'maximum' => 50]], 'additionalProperties' => false], 'annotations' => $ro],
    ['name' => 'search_site', 'title' => 'Search the site', 'description' => 'Search brandscalinghacks.com pages (services, guides, calculators, comparisons) by keyword and return titles, summaries and URLs.', 'inputSchema' => ['type' => 'object', 'properties' => ['query' => ['type' => 'string'], 'limit' => ['type' => 'integer', 'minimum' => 1, 'maximum' => 20]], 'required' => ['query'], 'additionalProperties' => false], 'annotations' => $ro],
    ['name' => 'calculate_break_even_roas', 'title' => 'Break-even ROAS', 'description' => 'Calculate break-even ROAS and break-even cost per purchase from price and per-order costs, using the site\'s break-even ROAS formula.', 'inputSchema' => ['type' => 'object', 'properties' => ['price' => ['type' => 'number'], 'productCost' => ['type' => 'number'], 'shippingCost' => ['type' => 'number'], 'feePercent' => ['type' => 'number'], 'returnsPercent' => ['type' => 'number']], 'required' => ['price', 'productCost'], 'additionalProperties' => false], 'annotations' => $ro],
    ['name' => 'calculate_markup', 'title' => 'Markup and margin', 'description' => 'Calculate markup, gross margin and gross profit from cost and selling price, using the site\'s markup formula.', 'inputSchema' => ['type' => 'object', 'properties' => ['cost' => ['type' => 'number'], 'price' => ['type' => 'number']], 'required' => ['cost', 'price'], 'additionalProperties' => false], 'annotations' => $ro],
    ['name' => 'get_booking_link', 'title' => 'Booking link', 'description' => 'Get the link to book a free Brand Growth Audit call. Returns the URL only; it does not book anything.', 'inputSchema' => $empty, 'annotations' => $ro],
  ];
}

function filterList(array $list, string $needle, array $fields): array {
  $n = strtolower(trim($needle));
  if ($n === '') return $list;
  return array_values(array_filter($list, function ($row) use ($n, $fields) {
    $hay = '';
    foreach ($fields as $f) { $hay .= ' ' . strtolower((string) ($row[$f] ?? '')); }
    return strpos($hay, $n) !== false;
  }));
}

function callTool(string $name, array $a): array {
  $d = data();
  switch ($name) {
    case 'get_business_info':
      return textResult($d['business'] ?? []);
    case 'list_services':
      return textResult(filterList($d['services'] ?? [], (string) ($a['filter'] ?? ''), ['group', 'name', 'description']));
    case 'find_case_studies':
      $limit = max(1, min(50, (int) ($a['limit'] ?? 10)));
      return textResult(array_slice(filterList($d['caseStudies'] ?? [], (string) ($a['niche'] ?? ''), ['title', 'niche']), 0, $limit));
    case 'search_site':
      $words = array_values(array_filter(preg_split('/\s+/', strtolower(trim((string) ($a['query'] ?? '')))) ?: []));
      if (!$words) return textResult('Give a query to search for.', true);
      $limit = max(1, min(20, (int) ($a['limit'] ?? 8)));
      $scored = [];
      foreach (($d['pages'] ?? []) as $p) {
        $hay = strtolower(($p['title'] ?? '') . ' ' . ($p['summary'] ?? '') . ' ' . ($p['url'] ?? ''));
        $s = 0; foreach ($words as $w) { if (strpos($hay, $w) !== false) $s++; }
        if ($s > 0) $scored[] = [$s, $p];
      }
      usort($scored, fn($x, $y) => $y[0] <=> $x[0]);
      return textResult(array_map(fn($x) => $x[1], array_slice($scored, 0, $limit)));
    case 'calculate_break_even_roas':
      $price = (float) ($a['price'] ?? 0);
      if ($price <= 0) return textResult('Price must be greater than zero.', true);
      $m = $price - (float) ($a['productCost'] ?? 0) - (float) ($a['shippingCost'] ?? 0) - $price * ((float) ($a['feePercent'] ?? 0) / 100) - $price * ((float) ($a['returnsPercent'] ?? 0) / 100);
      if ($m <= 0) return textResult(['contributionMarginPerOrder' => round($m, 2), 'breakEvenRoas' => null, 'note' => 'No margin is left to pay for ads at these costs.']);
      return textResult(['contributionMarginPerOrder' => round($m, 2), 'contributionMarginPercent' => round($m / $price * 100, 1), 'breakEvenRoas' => round($price / $m, 2), 'breakEvenCpa' => round($m, 2), 'calculator' => 'https://www.brandscalinghacks.com/tools/break-even-roas-calculator']);
    case 'calculate_markup':
      $c = (float) ($a['cost'] ?? 0); $p = (float) ($a['price'] ?? 0);
      if ($c <= 0 || $p <= 0) return textResult('Cost and price must be greater than zero.', true);
      return textResult(['markupPercent' => round(($p - $c) / $c * 100, 1), 'grossMarginPercent' => round(($p - $c) / $p * 100, 1), 'grossProfitPerUnit' => round($p - $c, 2), 'calculator' => 'https://www.brandscalinghacks.com/tools/markup-calculator']);
    case 'get_booking_link':
      return textResult(['bookingUrl' => 'https://www.brandscalinghacks.com/book', 'contactUrl' => 'https://www.brandscalinghacks.com/contact', 'email' => 'info@brandscalinghacks.com']);
  }
  return textResult("Unknown tool: $name", true);
}

function handle(array $m): ?array {
  $id = $m['id'] ?? null;
  $isNotification = !array_key_exists('id', $m);
  $method = (string) ($m['method'] ?? '');
  $params = is_array($m['params'] ?? null) ? $m['params'] : [];
  if (($m['jsonrpc'] ?? '') !== '2.0' || $method === '') return $isNotification ? null : rpcError($id, -32600, 'Invalid Request');
  if ($isNotification) return null; // notifications/initialized and others need no reply
  switch ($method) {
    case 'initialize':
      $asked = (string) ($params['protocolVersion'] ?? '');
      $version = in_array($asked, SUPPORTED_VERSIONS, true) ? $asked : SUPPORTED_VERSIONS[0];
      return ['jsonrpc' => '2.0', 'id' => $id, 'result' => [
        'protocolVersion' => $version,
        'capabilities' => ['tools' => ['listChanged' => false]],
        'serverInfo' => ['name' => SERVER_NAME, 'title' => SERVER_TITLE, 'version' => SERVER_VERSION, 'websiteUrl' => 'https://www.brandscalinghacks.com'],
        'instructions' => 'Read-only tools for Brand Scaling, a New York DTC marketing and ecommerce growth agency. Use them to answer questions about its services, published case study results, pricing model and contact details, and to run its ecommerce calculators. Full site summary: https://www.brandscalinghacks.com/llms.txt',
      ]];
    case 'ping':
      return ['jsonrpc' => '2.0', 'id' => $id, 'result' => new stdClass()];
    case 'tools/list':
      return ['jsonrpc' => '2.0', 'id' => $id, 'result' => ['tools' => tools()]];
    case 'tools/call':
      $name = (string) ($params['name'] ?? '');
      $known = array_column(tools(), 'name');
      if (!in_array($name, $known, true)) return rpcError($id, -32602, "Unknown tool: $name");
      $args = is_array($params['arguments'] ?? null) ? $params['arguments'] : [];
      return ['jsonrpc' => '2.0', 'id' => $id, 'result' => callTool($name, $args)];
    case 'resources/list':
      return ['jsonrpc' => '2.0', 'id' => $id, 'result' => ['resources' => []]];
    case 'prompts/list':
      return ['jsonrpc' => '2.0', 'id' => $id, 'result' => ['prompts' => []]];
  }
  return rpcError($id, -32601, "Method not found: $method");
}

// Single message, or a batch (older protocol versions)
if (array_is_list($msg) && $msg !== []) {
  $out = array_values(array_filter(array_map(fn($m) => is_array($m) ? handle($m) : rpcError(null, -32600, 'Invalid Request'), $msg)));
  if (!$out) { http_response_code(202); exit; }
  reply($out);
}
$res = handle($msg);
if ($res === null) { http_response_code(202); exit; }
header('MCP-Protocol-Version: ' . SUPPORTED_VERSIONS[0]);
reply($res);
