// Motor de demonstração: sem acesso a dados reais ou APIs.
export const menu = 'Olá! Sou a assistente virtual.\n1 Agendar\n2 Confirmar\n3 Remarcar\n4 Cancelar\n5 Informações\n6 Financeiro\n7 Atendente';
export function atender(state = {}, input = '') {
  const text = String(input).trim().toLowerCase();
  if (['menu','oi','olá','ola','0'].includes(text)) return {state:{step:'menu'},reply:menu};
  if (['7','humano','atendente'].includes(text)) return {state:{step:'humano'},reply:'O atendimento humano precisa ser acionado pela integração da clínica.',action:'HANDOFF_REQUIRED'};
  if (state.step === 'humano') return {state,reply:'O atendimento automático está pausado.',action:'HANDOFF_REQUIRED'};
  if (!state.step || state.step === 'menu') {
    if(text === '1') return {state:{step:'tipo'},reply:'Seu atendimento será 1 Particular ou 2 Convênio?'};
    const actions={'2':'CONFIRMAR','3':'REMARCAR','4':'CANCELAR','5':'INFORMACAO','6':'FINANCEIRO'};
    if(actions[text]) return {state:{step:'menu'},reply:'Esta operação precisa da integração autorizada da clínica.',action:actions[text]};
    return {state:{step:'menu'},reply:menu};
  }
  if(state.step === 'tipo'){
    if(!['1','2'].includes(text)) return {state,reply:'Escolha 1 Particular ou 2 Convênio.'};
    return {state:{step:'procedimento',tipo:text==='1'?'particular':'convenio'},reply:'Qual procedimento deseja agendar?'};
  }
  if(state.step === 'procedimento' && text) return {state:{...state,step:'integracao',procedimento:text},reply:'A consulta de profissionais e horários depende da integração autorizada da clínica (Clinicorp ou Agenda Pro). Nenhuma consulta foi agendada.',action:'AVAILABILITY_REQUIRED'};
  return {state,reply:'Digite MENU para reiniciar ou ATENDENTE para solicitar ajuda.'};
}
