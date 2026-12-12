# BLACK EAGLE TV — leitor incorporado

O site carrega `channels.json` e, ao selecionar um canal, abre o URL do campo `stream` dentro de um iframe no próprio modal do site. Assim o site apresenta a página/leitor original do endereço PHP; não tenta tratar uma página PHP como se fosse um ficheiro de vídeo.

## Exemplo
```json
{
  "site_name": "BLACK EAGLE TV",
  "channels": [
    {
      "id": "canal-1",
      "name": "Canal 1",
      "category": "Desporto",
      "logo": "https://teu-dominio.pt/logo.png",
      "stream": "https://teu-servidor.pt/player.php"
    }
  ]
}
```

## Limitações importantes
- O fornecedor do leitor tem de permitir que a página seja incorporada noutro site. Cabeçalhos `X-Frame-Options` ou CSP `frame-ancestors` podem bloquear o iframe; este site não tenta contornar essas proteções.
- O iframe apresenta a página original tal como o fornecedor a entrega, incluindo os seus anúncios/overlays e scripts de terceiros. O ficheiro MHT fornecido mostra conteúdo e recursos de terceiros, publicidade e rastreio; incorpora-o apenas se confiares no fornecedor.
- Para um leitor limpo e fiável, usa um embed oficial ou um URL de vídeo/HLS que tenhas autorização para distribuir.
- Mantém apenas transmissões próprias ou autorizadas.
