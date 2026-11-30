import { programasExemplo, responsaveisExemplo, atualizacaoProgramaExemplo } from '../mocks/programas.js'
import { obterDetalheIlustrativo } from '../mocks/detalhePrograma.js'

const usuario = { idUsuario: 1, nome: 'Mariana', sobrenome: 'Silva', email: 'mariana@example.org', statusConta: 'ativa', perfis: ['usuario'] }
const admin = { ...usuario, idUsuario: 2, nome: 'Ana', sobrenome: 'Ribeiro', email: 'ana@example.org', perfis: ['administrador'] }
const projetos = programasExemplo.flatMap(programa => obterDetalheIlustrativo(programa.idPrograma).projetos.map(p => ({ ...p, nomePrograma: programa.nomePrograma })))
const atividades = projetos.map((p, i) => ({
  idAtividade: i + 1, idProjeto: p.idProjeto, idPrograma: p.idPrograma, nomeProjeto: p.nomeProjeto,
  nomePrograma: p.nomePrograma, titulo: ['Oficina de inclusão digital', 'Encontro com a comunidade', 'Avaliação das ações'][i % 3],
  descricao: 'Acompanhamento das ações da iniciativa.', statusAtividade: p.statusProjeto === 'concluido' ? 'concluida' : 'em_andamento',
  dataInicio: '2026-11-01', dataFimPrevista: p.dataFimPrevista, nomeResponsavel: 'Mariana Silva', idResponsavel: 1
}))
const participacoes = obterDetalheIlustrativo(1).participacoes
const perfis = ['usuario', 'administrador'].map((nomePerfil, i) => ({ idPerfil: i + 1, nomePerfil, permissoes: [] }))
const tabelas = {
  programas: programasExemplo, projetos, atividades, perfis, participacoes,
  participantes: participacoes.map(p => ({ ...p, nome: p.nomeParticipante, sobrenome: p.sobrenomeParticipante })),
  usuarios: [usuario, admin].map((u,i) => ({ ...u, perfis: [perfis[i]] })),
  'responsaveis-iniciativa': responsaveisExemplo, atualizacoes: [{ ...atualizacaoProgramaExemplo, nomeUsuario: 'Mariana Silva', nomePrograma: programasExemplo[0].nomePrograma }],
  'tipos-vinculo': ['Estudante','Servidor','Colaborador'].map((nomeVinculo,i)=>({idTipoVinculo:i+1,nomeVinculo})),
  instituicoes: [{ idInstituicao: 1, nomeInstituicao: 'Instituição demonstrativa', sigla: 'ID' }],
  metas: [], permissoes: [], 'historico-alteracoes': [], 'solicitacoes-acesso': [], 'codigos-autorizacao': []
}
function paginar(itens, q) {
  const pagina = Number(q.get('pagina')) || 1
  const limite = Number(q.get('limite')) || 20
  return { dados: itens.slice((pagina-1)*limite,pagina*limite), paginacao: { pagina, limite, total: itens.length } }
}
export async function requisicao(caminho, opcoes = {}) {
  opcoes.signal?.throwIfAborted()
  const url = new URL(caminho, 'https://demo.invalid')
  const q = url.searchParams
  const [recurso, id] = url.pathname.slice(1).split('/')
  if (caminho === '/auth/cadastro/vinculos') return tabelas['tipos-vinculo'].map(v=>({idTipoVinculo:v.idTipoVinculo,nome:v.nomeVinculo}))
  if (caminho === '/auth/cadastro') return { usuario: { ...usuario, statusConta: 'pendente' } }
  if (caminho.startsWith('/auth/recuperacao')) return { mensagem: 'Simulação concluída. A demonstração não envia e-mails.' }
  if (recurso === 'auth') return { usuario: id === 'login-usuario' ? usuario : admin }
  if (recurso === 'solicitacoes-acesso' && opcoes.method === 'POST') return { mensagem: 'Solicitação simulada com sucesso.' }
  if (opcoes.method && opcoes.method !== 'GET') throw new Error('Esta demonstração permite consultar os dados de exemplo. A gravação está disponível no sistema completo.')
  if (recurso === 'inicio-usuario') return {usuario, programas: programasExemplo, consultadoEm:new Date().toISOString(), atualizacoes:tabelas.atualizacoes}
  if (recurso === 'administracao') {
    const lista = paginar(projetos.filter(p=>p.statusProjeto==='em_andamento'),q)
    return { indicadores:{programas:programasExemplo.length,projetos:projetos.length,atividadesAConcluir:atividades.filter(a=>a.statusAtividade!=='concluida').length,solicitacoesPendentes:0},projetosEmAcompanhamento:lista.dados.map(p=>({...p,totalAtividades:1,atividadesConcluidas:0})),paginacao:lista.paginacao,proximaAtividade:atividades[0] }
  }
  if (recurso === 'calendario') return atividades.filter(a=>a.dataFimPrevista.startsWith(q.get('mes') || '') && (!q.has('programa') || String(a.idPrograma)===q.get('programa')) && (!q.has('projeto') || String(a.idProjeto)===q.get('projeto')) && (!q.has('tipos') || q.get('tipos').split(',').includes('atividade')) && (!q.has('situacao') || q.get('situacao')===a.statusAtividade)).map(a=>({id:'atividade-'+a.idAtividade,idItem:a.idAtividade,tipo:'atividade',evento:'prazo',data:a.dataFimPrevista,titulo:a.titulo,situacao:a.statusAtividade,projeto:a.nomeProjeto,idProjeto:a.idProjeto}))
  const lista = tabelas[recurso] || []
  if (id) {
    const chave={usuarios:'idUsuario',projetos:'idProjeto',programas:'idPrograma'}[recurso]
    const item=lista.find(x=>String(x[chave])===id)
    if (!item) throw Object.assign(new Error('Registro não encontrado na demonstração.'),{status:404})
    if (recurso==='projetos') {
      const itens=atividades.filter(a=>String(a.idProjeto)===id)
      return {...item, atividades:itens, totalAtividades:itens.length, atividadesConcluidas:itens.filter(a=>a.statusAtividade==='concluida').length, participantesAtivos:0, participantes:[], responsaveis:[], metas:0, ultimaAtualizacao:null}
    }
    return item
  }
  const filtros=['idProjeto','idPrograma','statusProjeto','statusPrograma','statusAtividade','idResponsavel','idUsuario','statusConta','statusParticipacao']
  const busca=(q.get('busca')||'').toLocaleLowerCase('pt-BR')
  const itens=lista.filter(x=>filtros.every(k=>{
    if (!q.get(k)) return true
    if (k === 'idUsuario' && recurso === 'programas') return responsaveisExemplo.some(r=>r.idPrograma===x.idPrograma && String(r.idUsuario)===q.get(k))
    return String(x[k])===q.get(k)
  }) && (!busca || Object.values(x).some(v=>typeof v==='string' && v.toLocaleLowerCase('pt-BR').includes(busca))))
  const ordem = q.get('ordenacao')
  if (ordem === 'nome' || ordem === 'titulo') {
    const campo = recurso === 'programas' ? 'nomePrograma' : recurso === 'projetos' ? 'nomeProjeto' : 'titulo'
    itens.sort((a,b) => String(a[campo]).localeCompare(String(b[campo]), 'pt-BR'))
  }
  return paginar(itens,q)
}
