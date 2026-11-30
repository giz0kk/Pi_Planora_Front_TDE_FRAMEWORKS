const hora = 60 * 60 * 1000
const inicioDaSessao = Date.now()

const exemplos = {
  administrador: [
    ['solicitacao-pendente', 'solicitacao', 'Solicitação de acesso pendente',
      'Uma solicitação de acesso aguarda avaliação.', 2, '#solicitacoes'],
    ['codigo-a-expirar', 'codigo', 'Código de autorização perto de expirar',
      'Consulte a validade dos códigos ativos.', 5, '#codigos'],
    ['atualizacao-iniciativa', 'atualizacao', 'Atualização registrada em uma iniciativa',
      'Há um novo registro no histórico de alterações.', 24, '#historico']
  ],
  usuario: [
    ['projeto-atualizado', 'atualizacao', 'Atualização em um projeto',
      'Consulte a situação das iniciativas em andamento.', 2, '#projetos-user'],
    ['prazo-atividade', 'prazo', 'Prazo de atividade se aproximando',
      'Confira as próximas datas previstas de entrega.', 4, '#atividades-user'],
    ['projeto-concluido', 'conclusao', 'Projeto concluído',
      'Consulte os projetos que já foram concluídos.', 24, '#projetos-user?statusProjeto=concluido']
  ]
}

export async function listarNotificacoes(perfil) {
  const registros = Object.hasOwn(exemplos, perfil) ? exemplos[perfil] : []
  return registros.map(([id, tipo, titulo, descricao, horas, link]) => ({
    id,
    tipo,
    titulo,
    descricao,
    dataCriacao: new Date(inicioDaSessao - horas * hora).toISOString(),
    lida: false,
    link
  }))
}
