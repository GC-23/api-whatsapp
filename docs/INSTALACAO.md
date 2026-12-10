# Instalação local — Windows + VS Code

1. Instale Git, VS Code e Docker Desktop com WSL2. No PowerShell administrador: `wsl --install`. Reinicie, abra Ubuntu e habilite a integração WSL no Docker Desktop.
2. No terminal Ubuntu: `git clone https://github.com/GC-23/api-whatsapp.git`, `cd api-whatsapp`, `code .`.
3. Execute `cp .env.example .env`. Abra .env e substitua as três senhas/chaves de exemplo por valores distintos gerados com `openssl rand -hex 32`. Não altere a chave n8n depois de criar credenciais.
4. Execute `docker compose config --quiet`, depois `docker compose up -d` e `docker compose ps`.
5. Abra http://localhost:5678 e crie a conta proprietária do n8n (não use as antigas variáveis Basic Auth).
6. No n8n importe workflows/atendimento-demo.json usando Import from File. Execute manualmente; é um teste isolado, sem WhatsApp real.
7. Logs: `docker compose logs --tail=100 n8n`. Parar: `docker compose stop`. Nunca execute down -v se quiser preservar dados.
8. Para backup local: `mkdir -p backups; docker compose exec -T postgres pg_dump -U n8n n8n > backups/n8n.sql`. Proteja também o volume n8n e a chave de criptografia; teste restauração em ambiente separado.

A imagem n8n usa latest apenas para laboratório; fixe uma versão homologada antes de produção. Redis está disponível na rede interna, mas não está ligado ao n8n em modo fila. Não exponha o painel ou banco na internet.
