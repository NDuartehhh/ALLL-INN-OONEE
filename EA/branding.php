<?php
// Simulação simples de endpoint
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  $prompt = $_POST['prompt'] ?? '';
  echo json_encode([
    'ok' => true,
    'received' => mb_substr($prompt, 0, 140) . '...'
  ], JSON_UNESCAPED_UNICODE);
  exit;
}
http_response_code(200);
echo 'Branding endpoint ativo (simulação).';
