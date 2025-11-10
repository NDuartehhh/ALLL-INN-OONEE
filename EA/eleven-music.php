<?php
// Placeholder para integração futura.
// Você pode receber o POST do prompt e chamar sua API de música aqui.

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  $prompt = $_POST['prompt'] ?? '';
  // TODO: chamar serviço de geração.
  echo json_encode([
    'ok' => true,
    'message' => 'Simulação: música gerada para o prompt: ' . $prompt
  ]);
  exit;
}

http_response_code(200);
echo 'ElevenMusic endpoint pronto (simulação).';
