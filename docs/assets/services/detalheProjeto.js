import { api } from './api.js'
import { listarTodasPaginas } from './atividades.js'

export async function obterDetalheProjeto(idProjeto) {
  const projeto = await api.obterProjeto(idProjeto)
  const metas = projeto.metas === 0 ? [] : await listarTodasPaginas(api.listarMetas, { idProjeto })
  return { projeto, metas }
}
