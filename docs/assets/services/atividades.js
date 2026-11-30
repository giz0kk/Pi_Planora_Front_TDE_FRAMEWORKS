import { api } from './api.js'

import { listarTodasPaginas } from './paginacao.js'

export function listarProjetosParaFiltro(filtros) {
  return listarTodasPaginas(api.listarProjetos, filtros)
}

export const listarAtividades = api.listarAtividades
