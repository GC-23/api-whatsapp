import {test} from 'node:test';
import assert from 'node:assert/strict';
import {atender} from '../src/atendimento.mjs';
test('agendamento não confirma sem integração autorizada',()=>{
 let r=atender({},'oi');
 r=atender(r.state,'1');
 r=atender(r.state,'2');
 r=atender(r.state,'limpeza');
 assert.equal(r.action,'AVAILABILITY_REQUIRED');
 assert.match(r.reply,/Nenhuma consulta foi agendada/);
});
test('atendente pausa automação',()=>{
 const r=atender({},'7');
 assert.equal(r.state.step,'humano');
 assert.equal(atender(r.state,'1').action,'HANDOFF_REQUIRED');
});
