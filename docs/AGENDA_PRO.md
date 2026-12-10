# Integração Agenda Pro e Clinicorp

A seleção será por estabelecimento, a partir de configuração autenticada no servidor: `clinicorp` ou `agenda_pro`. Nunca aceitar o identificador da clínica informado pelo paciente como autorização.

O módulo src/integracoes.mjs define o roteador de adaptadores. Ele não implementa chamadas reais. Cada adaptador deverá implementar as operações disponíveis: consultar/cadastrar paciente, consultar profissionais e horários, agendar, confirmar, cancelar e remarcar.

## Agenda Pro
Usar uma API de servidor autenticada (por exemplo, uma Edge Function do Supabase após validar o contrato existente). Validar estabelecimento, identidade do paciente e permissões a cada operação. Não expor service role ao navegador, WhatsApp ou IA. Não modificar tabelas nem políticas existentes sem revisão. Utilizar transação e restrição de concorrência para evitar dupla reserva, e idempotência para reenvios.

## Clinicorp
Manter o adaptador separado, sujeito à documentação e credenciais oficiais.

## Configuração
Acrescentar manualmente ao .env local, sem sobrescrever as senhas existentes:
```dotenv
AGENDA_PRO_BASE_URL=
AGENDA_PRO_TOKEN=
```
Os campos são reservados para a futura API; não são usados pelo Docker neste estágio. Não publicar tokens. O roteador ainda não está ligado ao workflow n8n. Até a integração real ser implementada e testada, não confirmar nenhum agendamento.

## Validação
Executar npm test. Os testes usam adaptadores simulados; não verificam a API real. Próxima etapa: inspecionar o contrato do Agenda Pro e implementar o adaptador e o fluxo n8n.
