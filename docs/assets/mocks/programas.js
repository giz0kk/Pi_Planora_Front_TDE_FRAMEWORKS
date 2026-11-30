const outrosProgramas = [
  ['Cultura em Rede', 'Arte e cultura nos territórios', 'em_andamento', '2027-05-31'],
  ['Esporte para Todos', 'Atividades esportivas e convivência', 'planejado', '2027-07-15'],
  ['Ciência na Escola', 'Experiências e divulgação científica', 'concluido', '2026-10-31'],
  ['Memória Local', 'Preservação da história das comunidades', 'em_andamento', '2027-04-30'],
  ['Primeiros Passos', 'Apoio ao desenvolvimento na infância', 'planejado', '2027-08-31'],
  ['Conexão Trabalho', 'Formação para o mundo do trabalho', 'em_andamento', '2027-03-15'],
  ['Leitura em Movimento', 'Acesso a livros e atividades de leitura', 'concluido', '2026-09-30'],
  ['Água e Território', 'Educação sobre recursos hídricos', 'suspenso', '2027-05-15'],
  ['Comunidade Acessível', 'Acessibilidade e participação social', 'planejado', '2027-11-30']
]

export const programasExemplo = [
  {
    idPrograma: 1,
    nomePrograma: 'Educação e Cidadania',
    descricao: 'Formação, aprendizagem e inclusão digital',
    dataInicio: null,
    dataFimPrevista: '2026-12-20',
    dataConclusao: null,
    statusPrograma: 'em_andamento',
    dataCadastro: '2026-01-01T12:00:00Z',
    quantidadeProjetos: 4
  },
  {
    idPrograma: 2,
    nomePrograma: 'Territórios Sustentáveis',
    descricao: 'Ações socioambientais na comunidade',
    dataInicio: null,
    dataFimPrevista: '2027-03-31',
    dataConclusao: null,
    statusPrograma: 'em_andamento',
    dataCadastro: '2026-01-01T12:00:00Z',
    quantidadeProjetos: 3
  },
  {
    idPrograma: 3,
    nomePrograma: 'Cuidado em Rede',
    descricao: 'Promoção de saúde e bem-estar',
    dataInicio: null,
    dataFimPrevista: '2027-06-30',
    dataConclusao: null,
    statusPrograma: 'planejado',
    dataCadastro: '2026-01-01T12:00:00Z',
    quantidadeProjetos: 2
  },
  ...outrosProgramas.map(([nomePrograma, descricao, statusPrograma, dataFimPrevista], indice) => ({
    idPrograma: indice + 4,
    nomePrograma,
    descricao,
    dataInicio: null,
    dataFimPrevista,
    dataConclusao: statusPrograma === 'concluido' ? dataFimPrevista : null,
    statusPrograma,
    dataCadastro: '2026-01-01T12:00:00Z',
    quantidadeProjetos: 0
  }))
]

const nomesResponsaveis = ['Ana Ribeiro', 'Bruno Almeida', 'Carla Santos']
export const responsaveisExemplo = programasExemplo.map(({ idPrograma }, indice) => ({
  idResponsabilidade: idPrograma,
  idUsuario: indice % nomesResponsaveis.length + 1,
  nomeUsuario: nomesResponsaveis[indice % nomesResponsaveis.length],
  idPrograma,
  idProjeto: null,
  funcao: 'Coordenação',
  dataAtribuicao: '2026-03-01T12:00:00Z',
  dataEncerramento: null
}))

export const atualizacaoProgramaExemplo = {
  idAtualizacao: 1,
  idPrograma: 1,
  idProjeto: null,
  idUsuario: 1,
  descricao: 'Atualização de Educação e Cidadania',
  resultado: null,
  statusRegistrado: 'em_andamento',
  dataAtualizacao: '2026-11-05T12:00:00Z'
}
