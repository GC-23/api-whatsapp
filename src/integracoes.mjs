// Seleção por configuração confiável do estabelecimento, nunca pela mensagem do paciente.
export function selecionarIntegracao(clinica, adaptadores = {}) {
  const provedor = clinica?.provedor;
  if (!clinica?.id || !['clinicorp','agenda_pro'].includes(provedor))
    throw new Error('Integração da clínica não configurada');
  const adaptador = adaptadores[provedor];
  if (!adaptador) throw new Error('Integração indisponível');
  return { provedor, executar: async (acao, dados = {}) => {
    if (!['consultarPaciente','cadastrarPaciente','consultarProfissionais','consultarHorarios','agendar','confirmar','cancelar','remarcar'].includes(acao) || typeof adaptador[acao] !== 'function')
      throw new Error('Operação não implementada');
    return adaptador[acao]({ ...dados, clinicaId: clinica.id });
  }};
}
