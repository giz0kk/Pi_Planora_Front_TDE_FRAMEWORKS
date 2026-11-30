import { api } from './api.js'
import { listarTodasPaginas } from './atividades.js'

export async function obterDetalhePrograma(idPrograma) {
  let programa
  try {
    programa = await api.obterPrograma(idPrograma)
  } catch (falha) {
    if (falha.status === 404) return null
    throw falha
  }

  const filtro = { idPrograma }
  const [projetos, participacoes, responsaveis, atualizacoes] = await Promise.all([
    listarTodasPaginas(api.listarProjetos, filtro),
    listarTodasPaginas(api.listarParticipacoes, filtro),
    listarTodasPaginas(api.listarResponsaveis, { ...filtro, statusVinculo: 'em_exercicio' }),
    api.listarAtualizacoes({ ...filtro, pagina: 1, limite: 1 })
  ])
  return {
    programa, projetos, participacoes, responsaveis,
    ultimaAtualizacao: atualizacoes.dados[0] ?? null
  }
}
