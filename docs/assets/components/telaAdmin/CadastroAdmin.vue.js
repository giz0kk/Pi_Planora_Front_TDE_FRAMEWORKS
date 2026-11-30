import { createElementVNode as _createElementVNode, unref as _unref, withModifiers as _withModifiers, createTextVNode as _createTextVNode, openBlock as _openBlock, createElementBlock as _createElementBlock, vModelText as _vModelText, withDirectives as _withDirectives, vModelDynamic as _vModelDynamic, vModelCheckbox as _vModelCheckbox, toDisplayString as _toDisplayString, createCommentVNode as _createCommentVNode } from "../../vendor/vue.js"

const _hoisted_1 = { class: "auth-page" }
const _hoisted_2 = {
  class: "auth-card auth-card--signup",
  "aria-labelledby": "titulo-cadastro"
}
const _hoisted_3 = { class: "signup-header" }
const _hoisted_4 = { class: "signup-brand-group" }
const _hoisted_5 = ["src"]
const _hoisted_6 = { class: "signup-form-grid" }
const _hoisted_7 = { class: "form-field" }
const _hoisted_8 = { class: "input-wrap" }
const _hoisted_9 = { class: "form-field" }
const _hoisted_10 = { class: "input-wrap" }
const _hoisted_11 = { class: "form-field" }
const _hoisted_12 = { class: "input-wrap" }
const _hoisted_13 = { class: "form-field" }
const _hoisted_14 = { class: "input-wrap" }
const _hoisted_15 = { class: "form-field signup-form-grid__wide" }
const _hoisted_16 = { class: "input-wrap input-wrap--code" }
const _hoisted_17 = { class: "form-field" }
const _hoisted_18 = { class: "input-wrap" }
const _hoisted_19 = ["type"]
const _hoisted_20 = ["aria-label"]
const _hoisted_21 = { class: "form-field" }
const _hoisted_22 = { class: "input-wrap" }
const _hoisted_23 = ["type"]
const _hoisted_24 = ["aria-label"]
const _hoisted_25 = { class: "authorization-check" }
const _hoisted_26 = {
  key: 0,
  class: "form-message form-message--error",
  role: "alert"
}
const _hoisted_27 = ["disabled"]
const _hoisted_28 = {
  key: 1,
  class: "request-success",
  role: "status"
}

import { reactive, ref } from '../../vendor/vue.js'
const logo = new URL("../../assets/icons/logo.svg",import.meta.url).href
import { api } from '../../services/api.js'


const componente = {
  __name: 'CadastroAdmin',
  emits: ['navegar'],
  setup(__props, { emit: __emit }) {

const emit = __emit
const cadastro = reactive({
  nomeSolicitante: '',
  sobrenomeSolicitante: '',
  emailSolicitante: '',
  cargoSetor: '',
  codigoAutorizacao: '',
  senha: '',
  confirmarSenha: ''
})
const autorizoSolicitacao = ref(false)
const mostrarSenha = ref(false)
const mostrarConfirmacao = ref(false)
const enviandoSolicitacao = ref(false)
const erroSolicitacao = ref('')
const sucessoSolicitacao = ref('')

async function enviarSolicitacao() {
  erroSolicitacao.value = ''
  sucessoSolicitacao.value = ''

  if (cadastro.senha !== cadastro.confirmarSenha) {
    erroSolicitacao.value = 'As senhas não coincidem.'
    return
  }

  enviandoSolicitacao.value = true

  try {
    const resposta = await api.solicitarAcesso({
      ...cadastro,
      declaraAutorizacao: autorizoSolicitacao.value
    })
    sucessoSolicitacao.value = resposta.mensagem
    cadastro.codigoAutorizacao = ''
    cadastro.senha = ''
    cadastro.confirmarSenha = ''
  } catch (falha) {
    erroSolicitacao.value = falha.message
  } finally {
    enviandoSolicitacao.value = false
  }
}

return (_ctx, _cache) => {
  return (_openBlock(), _createElementBlock("main", _hoisted_1, [
    _cache[38] || (_cache[38] = _createElementVNode("div", {
      class: "auth-decoration auth-decoration--left",
      "aria-hidden": "true"
    }, null, -1 /* CACHED */)),
    _cache[39] || (_cache[39] = _createElementVNode("div", {
      class: "auth-decoration auth-decoration--right",
      "aria-hidden": "true"
    }, null, -1 /* CACHED */)),
    _createElementVNode("section", _hoisted_2, [
      _createElementVNode("header", _hoisted_3, [
        _createElementVNode("div", _hoisted_4, [
          _createElementVNode("a", {
            class: "brand brand--signup",
            href: "#login",
            "aria-label": "Planora — início",
            onClick: _cache[0] || (_cache[0] = _withModifiers($event => (emit('navegar', 'login')), ["prevent"]))
          }, [
            _createElementVNode("img", {
              src: _unref(logo),
              alt: "",
              class: "brand__symbol"
            }, null, 8 /* PROPS */, _hoisted_5),
            _cache[13] || (_cache[13] = _createElementVNode("span", null, "Planora", -1 /* CACHED */))
          ]),
          _cache[14] || (_cache[14] = _createElementVNode("span", { class: "admin-pill" }, [
            _createElementVNode("span", { "aria-hidden": "true" }, "◉"),
            _createTextVNode(" Cadastro restrito Admin")
          ], -1 /* CACHED */))
        ]),
        _createElementVNode("a", {
          class: "signup-back",
          href: "#login",
          onClick: _cache[1] || (_cache[1] = _withModifiers($event => (emit('navegar', 'login')), ["prevent"]))
        }, "← Voltar para Login Admin")
      ]),
      _cache[35] || (_cache[35] = _createElementVNode("h1", { id: "titulo-cadastro" }, "Solicitar Conta Administrativa", -1 /* CACHED */)),
      _cache[36] || (_cache[36] = _createElementVNode("p", { class: "auth-card__intro signup-intro" }, "O cadastro requer código de verificação ou autorização prévia da instituição", -1 /* CACHED */)),
      (!sucessoSolicitacao.value)
        ? (_openBlock(), _createElementBlock("form", {
            key: 0,
            class: "signup-form",
            onSubmit: _withModifiers(enviarSolicitacao, ["prevent"])
          }, [
            _createElementVNode("div", _hoisted_6, [
              _createElementVNode("label", _hoisted_7, [
                _cache[16] || (_cache[16] = _createElementVNode("span", null, "Nome", -1 /* CACHED */)),
                _createElementVNode("span", _hoisted_8, [
                  _cache[15] || (_cache[15] = _createElementVNode("svg", {
                    viewBox: "0 0 24 24",
                    "aria-hidden": "true"
                  }, [
                    _createElementVNode("circle", {
                      cx: "12",
                      cy: "8",
                      r: "3.5"
                    }),
                    _createElementVNode("path", { d: "M5 20c.7-3.6 3-5.5 7-5.5s6.3 1.9 7 5.5" })
                  ], -1 /* CACHED */)),
                  _withDirectives(_createElementVNode("input", {
                    "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((cadastro.nomeSolicitante) = $event)),
                    autocomplete: "given-name",
                    placeholder: "Seu nome",
                    required: ""
                  }, null, 512 /* NEED_PATCH */), [
                    [
                      _vModelText,
                      cadastro.nomeSolicitante,
                      void 0,
                      { trim: true }
                    ]
                  ])
                ])
              ]),
              _createElementVNode("label", _hoisted_9, [
                _cache[18] || (_cache[18] = _createElementVNode("span", null, "Sobrenome", -1 /* CACHED */)),
                _createElementVNode("span", _hoisted_10, [
                  _cache[17] || (_cache[17] = _createElementVNode("svg", {
                    viewBox: "0 0 24 24",
                    "aria-hidden": "true"
                  }, [
                    _createElementVNode("circle", {
                      cx: "12",
                      cy: "8",
                      r: "3.5"
                    }),
                    _createElementVNode("path", { d: "M5 20c.7-3.6 3-5.5 7-5.5s6.3 1.9 7 5.5" })
                  ], -1 /* CACHED */)),
                  _withDirectives(_createElementVNode("input", {
                    "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((cadastro.sobrenomeSolicitante) = $event)),
                    autocomplete: "family-name",
                    placeholder: "Seu sobrenome",
                    required: ""
                  }, null, 512 /* NEED_PATCH */), [
                    [
                      _vModelText,
                      cadastro.sobrenomeSolicitante,
                      void 0,
                      { trim: true }
                    ]
                  ])
                ])
              ]),
              _createElementVNode("label", _hoisted_11, [
                _cache[20] || (_cache[20] = _createElementVNode("span", null, "E-mail institucional", -1 /* CACHED */)),
                _createElementVNode("span", _hoisted_12, [
                  _cache[19] || (_cache[19] = _createElementVNode("svg", {
                    viewBox: "0 0 24 24",
                    "aria-hidden": "true"
                  }, [
                    _createElementVNode("rect", {
                      x: "3.5",
                      y: "5.5",
                      width: "17",
                      height: "13",
                      rx: "2"
                    }),
                    _createElementVNode("path", { d: "m4.5 7 7.5 5.5L19.5 7" })
                  ], -1 /* CACHED */)),
                  _withDirectives(_createElementVNode("input", {
                    "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((cadastro.emailSolicitante) = $event)),
                    type: "email",
                    autocomplete: "email",
                    placeholder: "seu.email@instituicao.edu.br",
                    required: ""
                  }, null, 512 /* NEED_PATCH */), [
                    [
                      _vModelText,
                      cadastro.emailSolicitante,
                      void 0,
                      { trim: true }
                    ]
                  ])
                ])
              ]),
              _createElementVNode("label", _hoisted_13, [
                _cache[22] || (_cache[22] = _createElementVNode("span", null, "Cargo/Setor", -1 /* CACHED */)),
                _createElementVNode("span", _hoisted_14, [
                  _cache[21] || (_cache[21] = _createElementVNode("svg", {
                    viewBox: "0 0 24 24",
                    "aria-hidden": "true"
                  }, [
                    _createElementVNode("rect", {
                      x: "3",
                      y: "7",
                      width: "18",
                      height: "13",
                      rx: "2"
                    }),
                    _createElementVNode("path", { d: "M8 7V4h8v3m-13 5h18m-11 0v2h4v-2" })
                  ], -1 /* CACHED */)),
                  _withDirectives(_createElementVNode("input", {
                    "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((cadastro.cargoSetor) = $event)),
                    autocomplete: "organization-title",
                    placeholder: "Seu cargo ou setor"
                  }, null, 512 /* NEED_PATCH */), [
                    [
                      _vModelText,
                      cadastro.cargoSetor,
                      void 0,
                      { trim: true }
                    ]
                  ])
                ])
              ]),
              _createElementVNode("label", _hoisted_15, [
                _cache[24] || (_cache[24] = _createElementVNode("span", null, "Código de Autorização Institucional", -1 /* CACHED */)),
                _createElementVNode("span", _hoisted_16, [
                  _cache[23] || (_cache[23] = _createElementVNode("svg", {
                    viewBox: "0 0 24 24",
                    "aria-hidden": "true"
                  }, [
                    _createElementVNode("circle", {
                      cx: "8",
                      cy: "15",
                      r: "4"
                    }),
                    _createElementVNode("path", { d: "m11 12 8-8 3 3-3 3-2-2-2 2 2 2-2 2" })
                  ], -1 /* CACHED */)),
                  _withDirectives(_createElementVNode("input", {
                    "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((cadastro.codigoAutorizacao) = $event)),
                    autocomplete: "one-time-code",
                    placeholder: "Digite o código de autorização",
                    required: ""
                  }, null, 512 /* NEED_PATCH */), [
                    [
                      _vModelText,
                      cadastro.codigoAutorizacao,
                      void 0,
                      { trim: true }
                    ]
                  ])
                ]),
                _cache[25] || (_cache[25] = _createElementVNode("small", { class: "field-help" }, "Informe o código fornecido pela sua instituição.", -1 /* CACHED */))
              ]),
              _createElementVNode("label", _hoisted_17, [
                _cache[28] || (_cache[28] = _createElementVNode("span", null, "Senha", -1 /* CACHED */)),
                _createElementVNode("span", _hoisted_18, [
                  _cache[27] || (_cache[27] = _createElementVNode("svg", {
                    viewBox: "0 0 24 24",
                    "aria-hidden": "true"
                  }, [
                    _createElementVNode("rect", {
                      x: "5",
                      y: "10",
                      width: "14",
                      height: "10",
                      rx: "2"
                    }),
                    _createElementVNode("path", { d: "M8 10V7a4 4 0 0 1 8 0v3" })
                  ], -1 /* CACHED */)),
                  _withDirectives(_createElementVNode("input", {
                    "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((cadastro.senha) = $event)),
                    type: mostrarSenha.value ? 'text' : 'password',
                    autocomplete: "new-password",
                    placeholder: "Crie uma senha",
                    required: ""
                  }, null, 8 /* PROPS */, _hoisted_19), [
                    [_vModelDynamic, cadastro.senha]
                  ]),
                  _createElementVNode("button", {
                    class: "input-action",
                    type: "button",
                    "aria-label": mostrarSenha.value ? 'Ocultar senha' : 'Mostrar senha',
                    onClick: _cache[8] || (_cache[8] = $event => (mostrarSenha.value = !mostrarSenha.value))
                  }, [...(_cache[26] || (_cache[26] = [
                    _createElementVNode("svg", {
                      viewBox: "0 0 24 24",
                      "aria-hidden": "true"
                    }, [
                      _createElementVNode("path", { d: "M2.5 12s3.4-6 9.5-6 9.5 6 9.5 6-3.4 6-9.5 6-9.5-6-9.5-6Z" }),
                      _createElementVNode("circle", {
                        cx: "12",
                        cy: "12",
                        r: "2.5"
                      })
                    ], -1 /* CACHED */)
                  ]))], 8 /* PROPS */, _hoisted_20)
                ])
              ]),
              _createElementVNode("label", _hoisted_21, [
                _cache[31] || (_cache[31] = _createElementVNode("span", null, "Confirmar Senha", -1 /* CACHED */)),
                _createElementVNode("span", _hoisted_22, [
                  _cache[30] || (_cache[30] = _createElementVNode("svg", {
                    viewBox: "0 0 24 24",
                    "aria-hidden": "true"
                  }, [
                    _createElementVNode("rect", {
                      x: "5",
                      y: "10",
                      width: "14",
                      height: "10",
                      rx: "2"
                    }),
                    _createElementVNode("path", { d: "M8 10V7a4 4 0 0 1 8 0v3" })
                  ], -1 /* CACHED */)),
                  _withDirectives(_createElementVNode("input", {
                    "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((cadastro.confirmarSenha) = $event)),
                    type: mostrarConfirmacao.value ? 'text' : 'password',
                    autocomplete: "new-password",
                    placeholder: "Repita sua senha",
                    required: ""
                  }, null, 8 /* PROPS */, _hoisted_23), [
                    [_vModelDynamic, cadastro.confirmarSenha]
                  ]),
                  _createElementVNode("button", {
                    class: "input-action",
                    type: "button",
                    "aria-label": mostrarConfirmacao.value ? 'Ocultar senha' : 'Mostrar senha',
                    onClick: _cache[10] || (_cache[10] = $event => (mostrarConfirmacao.value = !mostrarConfirmacao.value))
                  }, [...(_cache[29] || (_cache[29] = [
                    _createElementVNode("svg", {
                      viewBox: "0 0 24 24",
                      "aria-hidden": "true"
                    }, [
                      _createElementVNode("path", { d: "M2.5 12s3.4-6 9.5-6 9.5 6 9.5 6-3.4 6-9.5 6-9.5-6-9.5-6Z" }),
                      _createElementVNode("circle", {
                        cx: "12",
                        cy: "12",
                        r: "2.5"
                      })
                    ], -1 /* CACHED */)
                  ]))], 8 /* PROPS */, _hoisted_24)
                ])
              ])
            ]),
            _createElementVNode("label", _hoisted_25, [
              _withDirectives(_createElementVNode("input", {
                "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((autorizoSolicitacao).value = $event)),
                type: "checkbox",
                required: ""
              }, null, 512 /* NEED_PATCH */), [
                [_vModelCheckbox, autorizoSolicitacao.value]
              ]),
              _cache[32] || (_cache[32] = _createElementVNode("span", null, "Declaro ter autorização para solicitar acesso gestor no Planora", -1 /* CACHED */))
            ]),
            _cache[33] || (_cache[33] = _createElementVNode("p", { class: "signup-password-note" }, "A conta ficará pendente até a aprovação da solicitação pela instituição.", -1 /* CACHED */)),
            (erroSolicitacao.value)
              ? (_openBlock(), _createElementBlock("p", _hoisted_26, _toDisplayString(erroSolicitacao.value), 1 /* TEXT */))
              : _createCommentVNode("v-if", true),
            _createElementVNode("button", {
              class: "primary-button primary-button--navy",
              type: "submit",
              disabled: enviandoSolicitacao.value
            }, _toDisplayString(enviandoSolicitacao.value ? 'Enviando...' : 'Enviar Solicitação de Acesso'), 9 /* TEXT, PROPS */, _hoisted_27)
          ], 32 /* NEED_HYDRATION */))
        : (_openBlock(), _createElementBlock("div", _hoisted_28, [
            _cache[34] || (_cache[34] = _createElementVNode("span", {
              class: "request-success__mark",
              "aria-hidden": "true"
            }, "✓", -1 /* CACHED */)),
            _createElementVNode("p", null, _toDisplayString(sucessoSolicitacao.value), 1 /* TEXT */),
            _createElementVNode("button", {
              class: "text-button",
              type: "button",
              onClick: _cache[12] || (_cache[12] = $event => (emit('navegar', 'login')))
            }, "Voltar para Login Admin")
          ])),
      _cache[37] || (_cache[37] = _createElementVNode("p", { class: "signup-footer" }, "O envio da solicitação não concede acesso administrativo. A liberação depende da autorização da instituição.", -1 /* CACHED */))
    ])
  ]))
}
}

}
export default componente
