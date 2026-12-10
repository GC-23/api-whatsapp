import {test} from 'node:test';
import assert from 'node:assert/strict';
import {selecionarIntegracao} from '../src/integracoes.mjs';
test('seleciona Agenda Pro e preserva o identificador confiável da clínica',async()=>{
 const i=selecionarIntegracao({id:'a',provedor:'agenda_pro'},{agenda_pro:{consultarHorarios:async d=>d}});
 assert.equal((await i.executar('consultarHorarios',{clinicaId:'b'})).clinicaId,'a');
});
test('Clinicorp permanece disponível como opção',()=>{
 assert.equal(selecionarIntegracao({id:'b',provedor:'clinicorp'},{clinicorp:{}}).provedor,'clinicorp');
});
test('falha fechada quando não há integração',()=>{
 assert.throws(()=>selecionarIntegracao({id:'a',provedor:'agenda_pro'}));
});
test('não executa operação inexistente',async()=>{
 const i=selecionarIntegracao({id:'a',provedor:'agenda_pro'},{agenda_pro:{}});
 await assert.rejects(i.executar('agendar'));
});
