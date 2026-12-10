# Arquitetura e roteiro
WhatsApp → provedor autorizado → webhook n8n → validação/deduplicação → máquina de estados → Clinicorp → resposta pelo provedor.
OpenAI: classificação de intenção e respostas administrativas com dados minimizados. PostgreSQL: estado persistente e auditoria mínima. Redis: cache/locks opcionais.

## Estado do projeto
Módulos 1–4: fundamentos Docker/WSL/Portainer. Módulos 5–6: infraestrutura local Compose. Módulos 7–9: transporte e IA a configurar. Módulo 10: contrato Clinicorp pendente. Módulo 11: fluxo de atendimento a implementar após homologação.

## Produção
Preferir WhatsApp Business Platform oficial. Evolution via conexão não oficial pode resultar em bloqueios; não usar número clínico sem avaliação. Validar assinatura/autenticação do webhook, filtrar mensagens próprias e grupos, deduplicar IDs, verificar identidade e escopo, bloquear concorrência, registrar somente metadados necessários, manter HTTPS e backups protegidos. Encaminhamento humano deve criar tarefa real. LGPD: definir base legal, retenção, acesso, contratos com operadores e resposta a incidentes. Não utilizar dados reais no laboratório.
