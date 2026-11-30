import { reactive } from '../vendor/vue.js'
import { api } from '../services/api.js'

const estado = reactive({
  usuario: null,
  carregado: false
})

const chaveContaConsulta = 'planora:consulta:id-usuario'
let contaConsulta = null

function salvarContaConsulta(idUsuario) {
  contaConsulta = idUsuario == null ? null : String(idUsuario)
  try {
    if (contaConsulta == null) localStorage.removeItem(chaveContaConsulta)
    else localStorage.setItem(chaveContaConsulta, contaConsulta)
  } catch {
    // Mantém o identificador em memória se o navegador bloquear o armazenamento.
  }
}

function lerContaConsulta() {
  try {
    return localStorage.getItem(chaveContaConsulta)
  } catch {
    return contaConsulta
  }
}

export function useAuth() {
  return {
    get usuario() { return estado.usuario },
    get carregado() { return estado.carregado },
    async login(email, senha) {
      const resposta = await api.entrar(email, senha)
      estado.usuario = resposta.usuario
      estado.carregado = true
      salvarContaConsulta(estado.usuario?.idUsuario)
      return estado.usuario
    },
    async loginUsuario(email, senha) {
      const resposta = await api.entrarUsuario(email, senha)
      const usuario = resposta?.usuario
      salvarContaConsulta(usuario?.idUsuario)
      if (!usuario?.idUsuario) throw new Error('Não foi possível confirmar a sessão. Tente novamente.')
    },
    async verificarSessaoUsuario({ signal } = {}) {
      // O painel valida a sessão de consulta e retorna só o nome da conta.
      const idUsuario = lerContaConsulta()
      const resumo = await api.obterInicioUsuario({ signal })
      if (!resumo?.usuario) throw new Error('O servidor retornou um resumo inválido.')
      return {
        ...resumo,
        usuario: {
          ...resumo.usuario,
          idUsuario: idUsuario === lerContaConsulta() ? idUsuario : null
        }
      }
    },
    async verificarSessao({ propagarErro = false } = {}) {
      try {
        const resposta = await api.obterSessao()
        estado.usuario = resposta.usuario
      } catch (erro) {
        estado.usuario = null
        if (propagarErro) throw erro
      } finally {
        estado.carregado = true
      }
      return estado.usuario
    },
    async logout() {
      await api.sair()
      estado.usuario = null
      salvarContaConsulta(null)
    }
  }
}
