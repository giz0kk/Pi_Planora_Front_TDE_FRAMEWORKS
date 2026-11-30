import { resolveDynamicComponent as _resolveDynamicComponent, openBlock as _openBlock, createBlock as _createBlock } from "./vendor/vue.js"

import { computed, onMounted, onUnmounted, provide, ref } from './vendor/vue.js'
import { chaveRotaAtual, obterIdentificadorRota } from './router/index.js'
import { chaveMenuResponsivo, useMenuResponsivo } from './components/comum/useMenuResponsivo.js'
import LoginAdmin from './components/telaAdmin/LoginAdmin.vue.js'
import CadastroAdmin from './components/telaAdmin/CadastroAdmin.vue.js'
import RecuperacaoSenha from './components/telaAdmin/RecuperacaoSenha.vue.js'
import PainelAdmin from './components/telaAdmin/PainelAdmin.vue.js'
import ProgramasAdmin from './components/telaAdmin/ProgramasAdmin.vue.js'
import ProjetosAdmin from './components/telaAdmin/ProjetosAdmin.vue.js'
import AtividadesAdmin from './components/telaAdmin/AtividadesAdmin.vue.js'
import ResponsaveisAdmin from './components/telaAdmin/ResponsaveisAdmin.vue.js'
import ParticipantesAdmin from './components/telaAdmin/ParticipantesAdmin.vue.js'
import ExecucaoMetasAdmin from './components/telaAdmin/ExecucaoMetasAdmin.vue.js'
import HistoricoAdmin from './components/telaAdmin/HistoricoAdmin.vue.js'
import RelatoriosAdmin from './components/telaAdmin/RelatoriosAdmin.vue.js'
import AcessosPermissoesAdmin from './components/telaAdmin/AcessosPermissoesAdmin.vue.js'
import SolicitacoesAdmin from './components/telaAdmin/SolicitacoesAdmin.vue.js'
import CodigosAutorizacaoAdmin from './components/telaAdmin/CodigosAutorizacaoAdmin.vue.js'
import UserCadastro from './components/telasUser/UserCadastro.vue.js'
import UserLogin from './components/telasUser/UserLogin.vue.js'
import UserRecuperacaoSenha from './components/telasUser/UserRecuperacaoSenha.vue.js'
import UserInicio from './components/telasUser/UserInicio.vue.js'
import UserListaAtividades from './components/telasUser/UserListaAtividades.vue.js'
import UserProgramas from './components/telasUser/UserProgramas.vue.js'
import UserProjetos from './components/telasUser/UserProjetos.vue.js'
import UserCalendario from './components/telasUser/UserCalendario.vue.js'
import UserRelatorios from './components/telasUser/UserRelatorios.vue.js'
import UserDetalhePrograma from './components/telasUser/UserDetalhePrograma.vue.js'
import UserDetalheProjeto from './components/telasUser/UserDetalheProjeto.vue.js'


const componente = {
  __name: 'App',
  setup(__props) {

const componentes = {
  login: LoginAdmin,
  cadastro: CadastroAdmin,
  recuperacao: RecuperacaoSenha,
  painel: PainelAdmin,
  programas: ProgramasAdmin,
  projetos: ProjetosAdmin,
  atividades: AtividadesAdmin,
  responsaveis: ResponsaveisAdmin,
  participantes: ParticipantesAdmin,
  execucao: ExecucaoMetasAdmin,
  historico: HistoricoAdmin,
  relatorios: RelatoriosAdmin,
  acessos: AcessosPermissoesAdmin,
  solicitacoes: SolicitacoesAdmin,
  codigos: CodigosAutorizacaoAdmin,
  'cadastro-user': UserCadastro,
  'login-user': UserLogin,
  'recuperacao-user': UserRecuperacaoSenha,
  'inicio-user': UserInicio,
  'programas-user': UserProgramas,
  'programa-user': UserDetalhePrograma,
  'projetos-user': UserProjetos,
  'atividades-user': UserListaAtividades,
  'calendario-user': UserCalendario,
  'relatorios-user': UserRelatorios,
  'projeto-user': UserDetalheProjeto
}
function obterTelaAtual() {
  const identificador = obterIdentificadorRota(window.location.hash.slice(1))
  return Object.hasOwn(componentes, identificador) ? identificador : 'login-user'
}

const tela = ref(obterTelaAtual())
const telaAtual = computed(() => componentes[tela.value] || UserLogin)
provide(chaveRotaAtual, computed(() => tela.value))
provide(chaveMenuResponsivo, useMenuResponsivo(tela))

function navegar(destino) {
  const identificador = obterIdentificadorRota(destino)
  if (!Object.hasOwn(componentes, identificador)) return
  tela.value = identificador
  if (window.location.hash !== `#${destino}`) {
    window.location.hash = destino
  }
}

function sincronizarHash() {
  tela.value = obterTelaAtual()
}

onMounted(() => window.addEventListener('hashchange', sincronizarHash))
onUnmounted(() => window.removeEventListener('hashchange', sincronizarHash))

return (_ctx, _cache) => {
  return (_openBlock(), _createBlock(_resolveDynamicComponent(telaAtual.value), { onNavegar: navegar }, null, 32 /* NEED_HYDRATION */))
}
}

}
export default componente
