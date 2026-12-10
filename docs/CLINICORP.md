# Integração Clinicorp — pendente de homologação

Solicite ao suporte oficial documentação, URL base, autenticação, escopos, ambiente de testes, limites, exemplos e autorização para integração. Não foram fornecidos endpoints reais neste projeto.

No n8n crie credenciais HTTP compatíveis com o contrato e subworkflows para:
- localizar paciente após verificação de identidade;
- cadastrar paciente com consentimento e dados mínimos;
- listar profissionais, procedimentos e convênios;
- consultar disponibilidade por profissional, duração e data;
- criar agendamento com confirmação explícita e proteção contra duplicidade;
- confirmar, cancelar ou remarcar consulta vinculada ao paciente verificado.

Para cada operação, use HTTP Request com URL, método, corpo e autenticação exatamente conforme documentação oficial. Valide respostas e IDs antes de informar sucesso. Em timeout de escrita, reconcilie a consulta antes de repetir. Remarcação deve preservar a consulta anterior até confirmar a mudança. CPF sozinho não autentica um paciente. Não envie prontuário, CPF ou carteirinha à IA.
