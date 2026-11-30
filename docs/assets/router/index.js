export const chaveRotaAtual = Symbol('rotaAtual')

export function obterIdentificadorRota(destino) {
  return destino.split(/[/?]/, 1)[0]
}

export const itensAdmin = [
  { rota: 'painel', texto: 'Painel' },
  { rota: 'programas', texto: 'Programas' },
  { rota: 'projetos', texto: 'Projetos' },
  { rota: 'atividades', texto: 'Atividades', iconesPorRota: { atividades: 'atividades-quadrado' } },
  { rota: 'responsaveis', texto: 'Responsáveis', iconesPorRota: {
    acessos: 'responsaveis-alternativo', solicitacoes: 'responsaveis-alternativo', codigos: 'responsaveis-alternativo'
  } },
  { rota: 'participantes', texto: 'Participantes' },
  { rota: 'execucao', texto: 'Execução e metas', iconesPorRota: { painel: 'execucao-painel' } },
  { rota: 'historico', texto: 'Histórico' },
  { rota: 'relatorios', texto: 'Relatórios' },
  { rota: 'acessos', texto: 'Acessos e permissões' },
  { rota: 'solicitacoes', texto: 'Solicitações de acesso', subrotas: ['codigos'],
    iconesPorRota: { solicitacoes: 'solicitacoes-escudo', codigos: 'solicitacoes-escudo' } }
]

export const itensUsuario = [
  { rota: 'inicio-user', icone: 'inicio', texto: 'Início' },
  { rota: 'programas-user', icone: 'programas', texto: 'Programas', subrotas: ['programa-user'] },
  { rota: 'projetos-user', icone: 'projetos', texto: 'Projetos', subrotas: ['projeto-user'] },
  { rota: 'atividades-user', icone: 'atividades', texto: 'Atividades' },
  { rota: 'calendario-user', icone: 'calendario', texto: 'Calendário' },
  { rota: 'relatorios-user', icone: 'relatorios', texto: 'Relatórios' }
]
