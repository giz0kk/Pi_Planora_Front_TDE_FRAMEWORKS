import { api } from './api.js'
import { listarTodasPaginas } from './atividades.js'

export function listarOpcoesRelatorio({ tipoIniciativa, signal }) {
  const listar = tipoIniciativa === 'programa' ? api.listarProgramas : api.listarProjetos
  return listarTodasPaginas(listar, { signal })
}

export function filtroIniciativa(iniciativa) {
  const [tipo, id] = iniciativa.split(':')
  if (!id) return {}
  return tipo === 'programa' ? { idPrograma: id } : { idProjeto: id }
}

export function listarHistoricoRelatorio({
  iniciativa, tipoIniciativa, status, idUsuario, dataInicial, dataFinal, pagina, limite, signal
}) {
  const fusoHorario = Intl.DateTimeFormat().resolvedOptions().timeZone
  return api.listarAtualizacoes({
    ...filtroIniciativa(iniciativa), tipoIniciativa, statusIniciativa: status,
    idUsuario, dataInicial, dataFinal, fusoHorario, pagina, limite, signal
  })
}

export function listarResponsaveisRelatorio({ iniciativa, tipoIniciativa, signal }) {
  const tipo = iniciativa ? iniciativa.split(':')[0] : tipoIniciativa
  return listarTodasPaginas(api.listarResponsaveis, {
    ...filtroIniciativa(iniciativa), tipoIniciativa: tipo === 'todos' ? '' : tipo, signal
  })
}

export const dataNaoSelecionada = 'Nenhuma data selecionada'

function campoCsv(valor) {
  const texto = String(valor ?? '')
  const seguro = /^[\r\n\t]|^\s*[=+@\-]/u.test(texto) ? "'" + texto : texto
  return '"' + seguro.replaceAll('"', '""') + '"'
}

export function criarCsvRelatorio(atualizacoes, { dataInicial, dataFinal }) {
  const periodo = [dataInicial || dataNaoSelecionada, dataFinal || dataNaoSelecionada]
  const cabecalho = ['Data da atualização', 'Autor', 'Descrição', 'Resultado', 'Situação registrada', 'Data inicial', 'Data final']
  const linhas = atualizacoes.map(item => [
    item.dataAtualizacao, item.nomeUsuario, item.descricao, item.resultado, item.statusRegistrado, ...periodo
  ])
  if (!linhas.length) linhas.push(['', '', '', '', '', ...periodo])
  return '\uFEFF' + [cabecalho, ...linhas].map(linha => linha.map(campoCsv).join(';')).join('\r\n')
}
