import { api } from './api.js'

export async function listarTodasPaginas(listar, filtros) {
  const itens = []
  for (let pagina = 1; ; pagina++) {
    const { dados, paginacao } = await listar({ ...filtros, pagina, limite: 100 })
    itens.push(...dados)
    if (!dados.length || paginacao.pagina * paginacao.limite >= paginacao.total) return itens
  }
}

export function listarProjetosParaFiltro(filtros) {
  return listarTodasPaginas(api.listarProjetos, filtros)
}

export const listarAtividades = api.listarAtividades
