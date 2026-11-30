import { requisicao } from './demonstracao.js'

export const api = {
  vinculosCadastro: () => requisicao('/auth/cadastro/vinculos'),
  cadastrarUsuario: dados => requisicao('/auth/cadastro', {
    method: 'POST', body: JSON.stringify(dados)
  }),
  entrar: (email, senha) => requisicao('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, senha })
  }),
  entrarUsuario: (email, senha) => requisicao('/auth/login-usuario', {
    method: 'POST',
    body: JSON.stringify({ email, senha })
  }),
  obterSessao: () => requisicao('/auth/me'),
  sair: () => requisicao('/auth/logout', { method: 'POST' }),
  solicitarAcesso: (dados) => requisicao('/solicitacoes-acesso', {
    method: 'POST',
    body: JSON.stringify(dados)
  }),
  listarSolicitacoesAcesso: ({ pagina = 1, limite = 20, statusSolicitacao = '' } = {}) => {
    const parametros = new URLSearchParams({ pagina: String(pagina), limite: String(limite) })
    if (statusSolicitacao) parametros.set('statusSolicitacao', statusSolicitacao)
    return requisicao(`/solicitacoes-acesso?${parametros}`)
  },
  avaliarSolicitacaoAcesso: (idSolicitacao, statusSolicitacao) => requisicao(`/solicitacoes-acesso/${idSolicitacao}`, {
    method: 'PATCH', body: JSON.stringify({ statusSolicitacao })
  }),
  listarCodigosAutorizacao: ({ pagina = 1, limite = 20 } = {}) => {
    const parametros = new URLSearchParams({ pagina: String(pagina), limite: String(limite) })
    return requisicao(`/codigos-autorizacao?${parametros}`)
  },
  criarCodigoAutorizacao: (idInstituicao, dados) => requisicao(`/instituicoes/${idInstituicao}/codigos-autorizacao`, {
    method: 'POST', body: JSON.stringify(dados)
  }),
  revogarCodigoAutorizacao: (idCodigoAutorizacao) => requisicao(`/codigos-autorizacao/${idCodigoAutorizacao}`, {
    method: 'PATCH', body: JSON.stringify({ statusCodigo: 'revogado' })
  }),
  solicitarRecuperacao: (email) => requisicao('/auth/recuperacao', {
    method: 'POST',
    body: JSON.stringify({ email })
  }),
  confirmarRecuperacao: (token, novaSenha, confirmarSenha) => requisicao('/auth/recuperacao/confirmacao', {
    method: 'POST',
    body: JSON.stringify({ token, novaSenha, confirmarSenha })
  }),
  obterInicioUsuario: ({ signal } = {}) => requisicao('/inicio-usuario', { signal }),
  listarEventosCalendario: ({ mes, tipos, situacao, programa, projeto, signal }) => {
    const parametros = new URLSearchParams({ mes })
    if (tipos !== undefined) parametros.set('tipos', tipos)
    if (situacao) parametros.set('situacao', situacao)
    if (programa) parametros.set('programa', programa)
    if (projeto) parametros.set('projeto', projeto)
    return requisicao(`/calendario?${parametros}`, { signal })
  },
  obterPainelAdmin: ({ pagina = 1, limite = 5 } = {}) => {
    const parametros = new URLSearchParams({ pagina: String(pagina), limite: String(limite) })
    return requisicao(`/administracao/painel?${parametros}`)
  },
  listarProgramas: ({ pagina = 1, limite = 20, busca = '', statusPrograma = '', idUsuario = '', ordenacao, signal } = {}) => {
    const parametros = new URLSearchParams({ pagina: String(pagina), limite: String(limite) })
    if (busca) parametros.set('busca', busca)
    if (statusPrograma) parametros.set('statusPrograma', statusPrograma)
    if (idUsuario) parametros.set('idUsuario', idUsuario)
    if (ordenacao) parametros.set('ordenacao', ordenacao)
    return requisicao(`/programas?${parametros}`, { signal })
  },
  obterPrograma: (idPrograma) => requisicao(`/programas/${idPrograma}`),
  criarPrograma: (dados) => requisicao('/programas', {
    method: 'POST',
    body: JSON.stringify(dados)
  }),
  atualizarPrograma: (idPrograma, dados) => requisicao(`/programas/${idPrograma}`, {
    method: 'PATCH',
    body: JSON.stringify(dados)
  }),
  excluirPrograma: (idPrograma) => requisicao(`/programas/${idPrograma}`, { method: 'DELETE' }),
  listarProjetos: ({ pagina = 1, limite = 20, busca = '', idPrograma = '', statusProjeto = '', ordenacao, signal } = {}) => {
    const parametros = new URLSearchParams({ pagina: String(pagina), limite: String(limite) })
    if (busca) parametros.set('busca', busca)
    if (idPrograma) parametros.set('idPrograma', idPrograma)
    if (statusProjeto) parametros.set('statusProjeto', statusProjeto)
    if (ordenacao) parametros.set('ordenacao', ordenacao)
    return requisicao(`/projetos?${parametros}`, { signal })
  },
  obterProjeto: (idProjeto) => requisicao(`/projetos/${idProjeto}`),
  criarProjeto: (dados) => requisicao('/projetos', { method: 'POST', body: JSON.stringify(dados) }),
  atualizarProjeto: (idProjeto, dados) => requisicao(`/projetos/${idProjeto}`, { method: 'PATCH', body: JSON.stringify(dados) }),
  excluirProjeto: (idProjeto) => requisicao(`/projetos/${idProjeto}`, { method: 'DELETE' }),
  listarAtividades: ({
    pagina = 1, limite = 20, busca, idPrograma, idProjeto, statusAtividade, idResponsavel,
    dataInicial, dataFinal, ordenacao, incluirResponsaveis, signal
  } = {}) => {
    const parametros = new URLSearchParams({ pagina: String(pagina), limite: String(limite) })
    for (const [campo, valor] of Object.entries({
      busca, idPrograma, idProjeto, statusAtividade, idResponsavel, dataInicial, dataFinal, ordenacao, incluirResponsaveis
    })) {
      if (valor) parametros.set(campo, valor)
    }
    return requisicao(`/atividades?${parametros}`, { signal })
  },
  criarAtividade: (dados) => requisicao('/atividades', { method: 'POST', body: JSON.stringify(dados) }),
  atualizarAtividade: (idAtividade, dados) => requisicao(`/atividades/${idAtividade}`, { method: 'PATCH', body: JSON.stringify(dados) }),
  excluirAtividade: (idAtividade) => requisicao(`/atividades/${idAtividade}`, { method: 'DELETE' }),
  listarUsuarios: ({ pagina = 1, limite = 20, statusConta = '', busca = '', idPerfil = '' } = {}) => {
    const parametros = new URLSearchParams({ pagina: String(pagina), limite: String(limite) })
    if (statusConta) parametros.set('statusConta', statusConta)
    if (busca) parametros.set('busca', busca)
    if (idPerfil) parametros.set('idPerfil', idPerfil)
    return requisicao(`/usuarios?${parametros}`)
  },
  obterUsuario: (idUsuario) => requisicao(`/usuarios/${idUsuario}`),
  atualizarUsuario: (idUsuario, dados) => requisicao(`/usuarios/${idUsuario}`, { method: 'PATCH', body: JSON.stringify(dados) }),
  listarInstituicoes: ({ pagina = 1, limite = 100 } = {}) => requisicao(`/instituicoes?${new URLSearchParams({ pagina: String(pagina), limite: String(limite) })}`),
  listarTiposVinculo: ({ pagina = 1, limite = 100 } = {}) => requisicao(`/tipos-vinculo?${new URLSearchParams({ pagina: String(pagina), limite: String(limite) })}`),
  listarPerfis: ({ pagina = 1, limite = 100 } = {}) => requisicao(`/perfis?${new URLSearchParams({ pagina: String(pagina), limite: String(limite) })}`),
  listarPermissoes: ({ pagina = 1, limite = 100 } = {}) => requisicao(`/permissoes?${new URLSearchParams({ pagina: String(pagina), limite: String(limite) })}`),
  atribuirPerfilUsuario: (idUsuario, idPerfil) => requisicao(`/usuarios/${idUsuario}/perfis/${idPerfil}`, { method: 'PUT' }),
  removerPerfilUsuario: (idUsuario, idPerfil) => requisicao(`/usuarios/${idUsuario}/perfis/${idPerfil}`, { method: 'DELETE' }),
  atribuirPermissaoPerfil: (idPerfil, idPermissao) => requisicao(`/perfis/${idPerfil}/permissoes`, { method: 'POST', body: JSON.stringify({ idPermissao }) }),
  removerPermissaoPerfil: (idPerfil, idPermissao) => requisicao(`/perfis/${idPerfil}/permissoes/${idPermissao}`, { method: 'DELETE' }),
  listarResponsaveis: ({ pagina = 1, limite = 20, tipoIniciativa = '', idPrograma = '', idProjeto = '', statusVinculo = '', busca = '', signal } = {}) => {
    const parametros = new URLSearchParams({ pagina: String(pagina), limite: String(limite) })
    if (tipoIniciativa) parametros.set('tipoIniciativa', tipoIniciativa)
    if (idPrograma) parametros.set('idPrograma', idPrograma)
    if (idProjeto) parametros.set('idProjeto', idProjeto)
    if (statusVinculo) parametros.set('statusVinculo', statusVinculo)
    if (busca) parametros.set('busca', busca)
    return requisicao(`/responsaveis-iniciativa?${parametros}`, { signal })
  },
  criarResponsavel: (dados) => requisicao('/responsaveis-iniciativa', { method: 'POST', body: JSON.stringify(dados) }),
  atualizarResponsavel: (idResponsabilidade, dados) => requisicao(`/responsaveis-iniciativa/${idResponsabilidade}`, { method: 'PATCH', body: JSON.stringify(dados) }),
  listarParticipantes: ({ pagina = 1, limite = 20, busca = '', statusParticipacao = '' } = {}) => {
    const parametros = new URLSearchParams({ pagina: String(pagina), limite: String(limite) })
    if (busca) parametros.set('busca', busca)
    if (statusParticipacao) parametros.set('statusParticipacao', statusParticipacao)
    return requisicao(`/participantes?${parametros}`)
  },
  criarParticipante: (dados) => requisicao('/participantes', { method: 'POST', body: JSON.stringify(dados) }),
  atualizarParticipante: (idParticipante, dados) => requisicao(`/participantes/${idParticipante}`, { method: 'PATCH', body: JSON.stringify(dados) }),
  listarParticipacoes: ({ pagina = 1, limite = 100, idParticipante = '', idPrograma = '', idProjeto = '', statusParticipacao = '' } = {}) => {
    const parametros = new URLSearchParams({ pagina: String(pagina), limite: String(limite) })
    if (idParticipante) parametros.set('idParticipante', idParticipante)
    if (idPrograma) parametros.set('idPrograma', idPrograma)
    if (idProjeto) parametros.set('idProjeto', idProjeto)
    if (statusParticipacao) parametros.set('statusParticipacao', statusParticipacao)
    return requisicao(`/participacoes?${parametros}`)
  },
  criarParticipacao: (dados) => requisicao('/participacoes', { method: 'POST', body: JSON.stringify(dados) }),
  atualizarParticipacao: (idParticipacao, dados) => requisicao(`/participacoes/${idParticipacao}`, { method: 'PATCH', body: JSON.stringify(dados) }),
  listarMetas: ({ pagina = 1, limite = 100, idPrograma = '', idProjeto = '' } = {}) => {
    const parametros = new URLSearchParams({ pagina: String(pagina), limite: String(limite) })
    if (idPrograma) parametros.set('idPrograma', idPrograma)
    if (idProjeto) parametros.set('idProjeto', idProjeto)
    return requisicao(`/metas?${parametros}`)
  },
  criarMeta: (dados) => requisicao('/metas', { method: 'POST', body: JSON.stringify(dados) }),
  atualizarMeta: (idMeta, dados) => requisicao(`/metas/${idMeta}`, { method: 'PATCH', body: JSON.stringify(dados) }),
  excluirMeta: (idMeta) => requisicao(`/metas/${idMeta}`, { method: 'DELETE' }),
  listarAtualizacoes: ({
    pagina = 1, limite = 100, idPrograma, idProjeto, idUsuario, dataInicial, dataFinal, fusoHorario,
    tipoIniciativa, statusIniciativa, signal
  } = {}) => {
    const parametros = new URLSearchParams({ pagina: String(pagina), limite: String(limite) })
    if (tipoIniciativa !== undefined) parametros.set('tipoIniciativa', tipoIniciativa)
    for (const [campo, valor] of Object.entries({
      idPrograma, idProjeto, idUsuario, dataInicial, dataFinal, fusoHorario, statusIniciativa
    })) {
      if (valor) parametros.set(campo, valor)
    }
    return requisicao(`/atualizacoes?${parametros}`, { signal })
  },
  criarAtualizacao: (dados) => requisicao('/atualizacoes', { method: 'POST', body: JSON.stringify(dados) }),
  listarHistoricoAlteracoes: ({ pagina = 1, limite = 20, entidade = '', idRegistro = '', idUsuario = '', operacao = '', dataInicial = '', dataFinal = '' } = {}) => {
    const parametros = new URLSearchParams({ pagina: String(pagina), limite: String(limite) })
    if (entidade) parametros.set('entidade', entidade)
    if (idRegistro) parametros.set('idRegistro', idRegistro)
    if (idUsuario) parametros.set('idUsuario', idUsuario)
    if (operacao) parametros.set('operacao', operacao)
    if (dataInicial) parametros.set('dataInicial', dataInicial)
    if (dataFinal) parametros.set('dataFinal', dataFinal)
    return requisicao(`/historico-alteracoes?${parametros}`)
  }
}
