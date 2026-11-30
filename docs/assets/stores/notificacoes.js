import { computed, reactive, ref, toValue, watch } from '../vendor/vue.js'
import { listarNotificacoes } from '../services/notificacoes.js'

const leiturasPorConta = reactive(new Map())

function lerIds(chave) {
  try {
    const ids = JSON.parse(localStorage.getItem(chave) ?? '[]')
    return Array.isArray(ids) ? ids.filter(id => typeof id === 'string') : []
  } catch {
    return []
  }
}

export function useNotificacoes(idUsuario, perfil) {
  const registros = ref([])
  const chave = computed(() => {
    const id = toValue(idUsuario)
    return id == null || id === '' ? '' : `planora:notificacoes:lidas:${toValue(perfil)}:${id}`
  })

  watch(chave, async (atual, _, aoCancelar) => {
    registros.value = []
    if (!atual) return

    let ativo = true
    aoCancelar(() => { ativo = false })
    leiturasPorConta.set(atual, new Set([...lerIds(atual), ...(leiturasPorConta.get(atual) ?? [])]))

    try {
      const resultado = await listarNotificacoes(toValue(perfil))
      if (ativo) registros.value = resultado
    } catch {
      if (ativo) registros.value = []
    }
  }, { immediate: true, flush: 'sync' })

  const itens = computed(() => {
    const idsLidos = leiturasPorConta.get(chave.value)
    return registros.value.map(item => ({
      ...item,
      lida: item.lida || Boolean(idsLidos?.has(item.id))
    }))
  })
  const naoLidas = computed(() => itens.value.filter(item => !item.lida).length)

  function marcar(ids) {
    const atual = chave.value
    if (!atual || !ids.length) return

    const lidas = new Set([...lerIds(atual), ...(leiturasPorConta.get(atual) ?? []), ...ids])
    leiturasPorConta.set(atual, lidas)
    try {
      localStorage.setItem(atual, JSON.stringify([...lidas]))
    } catch {
      // Mantém a leitura em memória quando o armazenamento está indisponível.
    }
  }

  function marcarComoLida(id) {
    if (itens.value.some(item => item.id === id && !item.lida)) marcar([id])
  }

  function marcarTodasComoLidas() {
    marcar(itens.value.filter(item => !item.lida).map(item => item.id))
  }

  return { itens, naoLidas, marcarComoLida, marcarTodasComoLidas }
}
