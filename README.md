# BLACK EAGLE TV — Site

## Onde colocar link e imagem
Na raiz do repositório, abre `channels.json`. Cada canal tem:
- `name`: nome do canal
- `category`: categoria
- `logo`: URL direta da imagem/logótipo (PNG/JPG/WEBP)
- `stream`: URL direta da transmissão que tens autorização para usar (ex.: HLS `.m3u8`)

Exemplo:
```json
{
  "id": "sport-demo",
  "name": "Canal Desportivo",
  "category": "Desporto",
  "logo": "https://teu-dominio.pt/imagens/logo.png",
  "stream": "https://teu-dominio.pt/live/canal.m3u8"
}
```
Substitui os valores vazios pelos teus endereços autorizados. Guarda/commita o ficheiro. O site e o addon Kodi usam a mesma lista `channels.json`.

## Publicar
GitHub → criar repositório → carregar todos os ficheiros → Settings → Pages → Deploy from a branch → `main` / `root`.
