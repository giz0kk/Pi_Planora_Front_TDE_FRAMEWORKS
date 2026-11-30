import { api } from './api.js'

export const listarProjetos = api.listarProjetos

export async function listarProjetosEmAndamento() {
  const resposta = await listarProjetos({ pagina: 1, limite: 50, statusProjeto: 'em_andamento' })
  if (!Array.isArray(resposta?.dados) || !Number.isSafeInteger(resposta.paginacao?.total)) {
    throw new Error('O servidor retornou uma lista de projetos inválida.')
  }
  return resposta
}

export async function listarProgramasDoUsuario({ signal } = {}) {
  const { programas } = await api.obterInicioUsuario({ signal })
  return programas
}
