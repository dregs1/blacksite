# BLACK EAGLE TV — links de transmissão PHP

Esta versão mantém a lista de canais em `channels.json`. O campo `stream` pode ser um URL terminado em `.m3u8` ou um endpoint `.php` que devolva uma transmissão compatível, como uma playlist HLS.

Exemplo de estrutura:
```json
{
  "site_name": "BLACK EAGLE TV",
  "channels": [
    {
      "id": "canal-exemplo",
      "name": "Nome do Canal",
      "category": "Desporto",
      "logo": "https://teu-dominio.pt/logo.png",
      "stream": "https://teu-dominio.pt/stream.php?id=1"
    }
  ]
}
```

## Importante
- O URL PHP no campo `stream` tem de devolver vídeo num formato suportado pelo navegador, idealmente HLS.
- O servidor de transmissão tem de permitir pedidos cross-origin (CORS) quando estiver noutro domínio.
- Alguns URLs PHP podem exigir cookies, sessão ou cabeçalhos especiais; nesses casos o navegador pode não conseguir reproduzir diretamente.
- Só uses transmissões próprias ou para as quais tens autorização.
- O site continua a carregar a lista `channels.json`; não precisa de uma API PHP separada para a lista de canais.
