import { createElementVNode as _createElementVNode, unref as _unref, withModifiers as _withModifiers, openBlock as _openBlock, createElementBlock as _createElementBlock, toDisplayString as _toDisplayString, vModelText as _vModelText, withDirectives as _withDirectives, createCommentVNode as _createCommentVNode } from "../../vendor/vue.js"

const _hoisted_1 = { class: "auth-page" }
const _hoisted_2 = {
  class: "auth-card auth-card--recovery",
  "aria-labelledby": "titulo-recuperacao"
}
const _hoisted_3 = ["src"]
const _hoisted_4 = { id: "titulo-recuperacao" }
const _hoisted_5 = { class: "auth-card__intro recovery-intro" }
const _hoisted_6 = { class: "form-field" }
const _hoisted_7 = { class: "input-wrap" }
const _hoisted_8 = { class: "form-field" }
const _hoisted_9 = { class: "input-wrap" }
const _hoisted_10 = {
  key: 0,
  class: "form-message form-message--error",
  role: "alert"
}
const _hoisted_11 = ["disabled"]
const _hoisted_12 = { class: "form-field" }
const _hoisted_13 = { class: "input-wrap" }
const _hoisted_14 = {
  key: 0,
  class: "form-message form-message--error",
  role: "alert"
}
const _hoisted_15 = ["disabled"]
const _hoisted_16 = {
  key: 2,
  class: "recovery-result",
  role: "status"
}
const _hoisted_17 = { class: "recovery-footer" }

import { ref } from '../../vendor/vue.js'
const logo = new URL("../../assets/icons/logo.svg",import.meta.url).href
import { api } from '../../services/api.js'


const componente = {
  __name: 'UserRecuperacaoSenha',
  emits: ['navegar'],
  setup(__props, { emit: __emit }) {

const emit = __emit
const email = ref('')
const token = ref(new URLSearchParams(window.location.search).get('token') || '')
const novaSenha = ref('')
const confirmarSenha = ref('')
const enviando = ref(false)
const erro = ref('')
const mensagem = ref('')
const senhaAtualizada = ref(false)

async function solicitarLink() {
  erro.value = ''
  enviando.value = true
  try {
    const resposta = await api.solicitarRecuperacao(email.value)
    mensagem.value = resposta.mensagem
  } catch (falha) {
    erro.value = falha.message
  } finally {
    enviando.value = false
  }
}

async function atualizarSenha() {
  erro.value = ''
  mensagem.value = ''
  if (novaSenha.value !== confirmarSenha.value) {
    erro.value = 'As senhas não coincidem.'
    return
  }

  enviando.value = true
  try {
    const resposta = await api.confirmarRecuperacao(token.value, novaSenha.value, confirmarSenha.value)
    senhaAtualizada.value = true
    mensagem.value = resposta.mensagem
    novaSenha.value = ''
    confirmarSenha.value = ''
    window.history.replaceState(null, '', `${window.location.pathname}#recuperacao-user`)
    token.value = ''
  } catch (falha) {
    erro.value = falha.message
  } finally {
    enviando.value = false
  }
}

return (_ctx, _cache) => {
  return (_openBlock(), _createElementBlock("main", _hoisted_1, [
    _cache[10] || (_cache[10] = _createElementVNode("div", {
      class: "auth-decoration auth-decoration--left",
      "aria-hidden": "true"
    }, null, -1 /* CACHED */)),
    _cache[11] || (_cache[11] = _createElementVNode("div", {
      class: "auth-decoration auth-decoration--right",
      "aria-hidden": "true"
    }, null, -1 /* CACHED */)),
    _createElementVNode("section", _hoisted_2, [
      _createElementVNode("a", {
        class: "brand",
        href: "#login-user",
        "aria-label": "Planora, início",
        onClick: _cache[0] || (_cache[0] = _withModifiers($event => (emit('navegar', 'login-user')), ["prevent"]))
      }, [
        _createElementVNode("img", {
          src: _unref(logo),
          alt: "",
          class: "brand__symbol"
        }, null, 8 /* PROPS */, _hoisted_3),
        _cache[5] || (_cache[5] = _createElementVNode("span", null, "Planora", -1 /* CACHED */))
      ]),
      _cache[9] || (_cache[9] = _createElementVNode("div", {
        class: "recovery-shield",
        "aria-hidden": "true"
      }, [
        _createElementVNode("svg", {
          viewBox: "0 0 32 32",
          fill: "none"
        }, [
          _createElementVNode("path", { d: "M16 3.5 27 8v7.1c0 7.2-4.6 11.7-11 14.1C9.6 26.8 5 22.3 5 15.1V8l11-4.5Z" }),
          _createElementVNode("path", { d: "m11.5 15.7 3.1 3.1 6.2-6.5" })
        ])
      ], -1 /* CACHED */)),
      _createElementVNode("h1", _hoisted_4, _toDisplayString(token.value ? 'Definir nova senha' : 'Recuperar senha'), 1 /* TEXT */),
      _createElementVNode("p", _hoisted_5, _toDisplayString(token.value ? 'Escolha uma nova senha para sua conta de usuário.' : 'Informe o e-mail da sua conta. Se ela estiver ativa, enviaremos um link seguro para redefinir sua senha.'), 1 /* TEXT */),
      (token.value && !senhaAtualizada.value)
        ? (_openBlock(), _createElementBlock("form", {
            key: 0,
            class: "recovery-form",
            onSubmit: _withModifiers(atualizarSenha, ["prevent"])
          }, [
            _createElementVNode("label", _hoisted_6, [
              _cache[6] || (_cache[6] = _createElementVNode("span", null, "Nova senha", -1 /* CACHED */)),
              _createElementVNode("span", _hoisted_7, [
                _withDirectives(_createElementVNode("input", {
                  "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((novaSenha).value = $event)),
                  type: "password",
                  autocomplete: "new-password",
                  placeholder: "Digite a nova senha",
                  required: ""
                }, null, 512 /* NEED_PATCH */), [
                  [_vModelText, novaSenha.value]
                ])
              ])
            ]),
            _createElementVNode("label", _hoisted_8, [
              _cache[7] || (_cache[7] = _createElementVNode("span", null, "Confirmar nova senha", -1 /* CACHED */)),
              _createElementVNode("span", _hoisted_9, [
                _withDirectives(_createElementVNode("input", {
                  "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((confirmarSenha).value = $event)),
                  type: "password",
                  autocomplete: "new-password",
                  placeholder: "Repita a nova senha",
                  required: ""
                }, null, 512 /* NEED_PATCH */), [
                  [_vModelText, confirmarSenha.value]
                ])
              ])
            ]),
            (erro.value)
              ? (_openBlock(), _createElementBlock("p", _hoisted_10, _toDisplayString(erro.value), 1 /* TEXT */))
              : _createCommentVNode("v-if", true),
            _createElementVNode("button", {
              class: "primary-button primary-button--navy",
              type: "submit",
              disabled: enviando.value
            }, _toDisplayString(enviando.value ? 'Salvando...' : 'Salvar nova senha'), 9 /* TEXT, PROPS */, _hoisted_11)
          ], 32 /* NEED_HYDRATION */))
        : (!token.value && !mensagem.value)
          ? (_openBlock(), _createElementBlock("form", {
              key: 1,
              class: "recovery-form",
              onSubmit: _withModifiers(solicitarLink, ["prevent"])
            }, [
              _createElementVNode("label", _hoisted_12, [
                _cache[8] || (_cache[8] = _createElementVNode("span", null, "E-mail da conta", -1 /* CACHED */)),
                _createElementVNode("span", _hoisted_13, [
                  _withDirectives(_createElementVNode("input", {
                    "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((email).value = $event)),
                    type: "email",
                    autocomplete: "email",
                    placeholder: "seu.email@dominio.com",
                    required: ""
                  }, null, 512 /* NEED_PATCH */), [
                    [
                      _vModelText,
                      email.value,
                      void 0,
                      { trim: true }
                    ]
                  ])
                ])
              ]),
              (erro.value)
                ? (_openBlock(), _createElementBlock("p", _hoisted_14, _toDisplayString(erro.value), 1 /* TEXT */))
                : _createCommentVNode("v-if", true),
              _createElementVNode("button", {
                class: "primary-button primary-button--navy",
                type: "submit",
                disabled: enviando.value
              }, _toDisplayString(enviando.value ? 'Enviando...' : 'Enviar link de recuperação'), 9 /* TEXT, PROPS */, _hoisted_15)
            ], 32 /* NEED_HYDRATION */))
          : (_openBlock(), _createElementBlock("div", _hoisted_16, [
              _createElementVNode("p", null, _toDisplayString(mensagem.value), 1 /* TEXT */)
            ])),
      _createElementVNode("div", _hoisted_17, [
        _createElementVNode("a", {
          href: "#login-user",
          onClick: _cache[4] || (_cache[4] = _withModifiers($event => (emit('navegar', 'login-user')), ["prevent"]))
        }, "← Voltar para o login de usuário")
      ])
    ])
  ]))
}
}

}
export default componente
