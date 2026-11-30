import { atualizacaoProgramaExemplo, programasExemplo, responsaveisExemplo } from './programas.js'

const projetos = [
  [1, 'Conecta Educação', 'em_andamento', '2026-12-20'],
  [1, 'Aprender em Rede', 'concluido', '2026-09-30'],
  [1, 'Biblioteca Digital', 'em_andamento', '2026-12-15'],
  [1, 'Cidadania na Escola', 'planejado', '2026-12-20'],
  [2, 'Cidade Mais Verde', 'em_andamento', '2027-03-31'],
  [2, 'Hortas Comunitárias', 'em_andamento', '2027-02-28'],
  [2, 'Trilhas Sustentáveis', 'planejado', '2027-03-31'],
  [3, 'Saúde Perto de Você', 'planejado', '2027-06-30'],
  [3, 'Rede de Bem-Estar', 'planejado', '2027-06-15']
].map(([idPrograma, nomeProjeto, statusProjeto, dataFimPrevista], indice) => ({
  idProjeto: indice + 1,
  idPrograma,
  nomeProjeto,
  descricao: null,
  dataInicio: null,
  dataFimPrevista,
  dataConclusao: statusProjeto === 'concluido' ? dataFimPrevista : null,
  statusProjeto,
  dataCadastro: '2026-01-01T12:00:00Z'
}))

const participacoes = [
  ['Lúcia', 'Martins', '2026-04-01', 'suspensa'],
  ['Camila', 'Rocha', '2026-04-10', 'ativa']
].map(([nomeParticipante, sobrenomeParticipante, dataIngresso, statusParticipacao], indice) => ({
  idParticipacao: indice + 1,
  idParticipante: indice + 1,
  nomeParticipante,
  sobrenomeParticipante,
  idPrograma: 1,
  idProjeto: null,
  dataIngresso,
  dataDesligamento: null,
  statusParticipacao
}))

export function obterDetalheIlustrativo(idPrograma) {
  const vinculadoAoPrograma = item => String(item.idPrograma) === String(idPrograma)
  const programa = programasExemplo.find(vinculadoAoPrograma)
  if (!programa) return null
  return {
    programa,
    projetos: projetos.filter(vinculadoAoPrograma),
    participacoes: participacoes.filter(vinculadoAoPrograma),
    responsaveis: responsaveisExemplo.filter(vinculadoAoPrograma),
    ultimaAtualizacao: vinculadoAoPrograma(atualizacaoProgramaExemplo) ? atualizacaoProgramaExemplo : null
  }
}
