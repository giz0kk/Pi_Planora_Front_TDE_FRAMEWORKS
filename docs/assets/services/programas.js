import { api } from './api.js'
import { listarTodasPaginas } from './atividades.js'

export async function listarResponsaveisDosProgramas({ signal } = {}) {
  const vinculos = await listarTodasPaginas(api.listarResponsaveis, {
    tipoIniciativa: 'programa',
    statusVinculo: 'em_exercicio', signal
  })
  const opcoes = new Map()
  const porPrograma = new Map()

  for (const { idUsuario, idPrograma, nomeUsuario } of vinculos) {
    const id = String(idPrograma)
    const responsaveis = porPrograma.get(id) ?? new Map()
    responsaveis.set(String(idUsuario), nomeUsuario)
    porPrograma.set(id, responsaveis)
    opcoes.set(String(idUsuario), { idUsuario, nomeUsuario })
  }

  return { opcoes: [...opcoes.values()], porPrograma }
}

export async function listarProgramas(filtros, porPrograma) {
  const { dados, paginacao } = await api.listarProgramas(filtros)
  return {
    dados: dados.map(programa => {
      const responsaveis = porPrograma.get(String(programa.idPrograma))
      const nomesResponsaveis = responsaveis ? [...responsaveis.values()].join(', ') : ''
      return { ...programa, nomesResponsaveis }
    }),
    paginacao
  }
}
