import { createElementVNode as _createElementVNode, unref as _unref, openBlock as _openBlock, createElementBlock as _createElementBlock, createCommentVNode as _createCommentVNode, vModelText as _vModelText, withDirectives as _withDirectives, createTextVNode as _createTextVNode, vModelDynamic as _vModelDynamic, toDisplayString as _toDisplayString, renderList as _renderList, Fragment as _Fragment, vModelSelect as _vModelSelect, vModelCheckbox as _vModelCheckbox, withModifiers as _withModifiers } from "../../vendor/vue.js"

const _hoisted_1 = { class: "auth-page" }
const _hoisted_2 = {
  key: 0,
  class: "auth-card confirmacao",
  "aria-labelledby": "titulo-confirmacao"
}
const _hoisted_3 = { class: "brand" }
const _hoisted_4 = ["src"]
const _hoisted_5 = {
  key: 1,
  class: "auth-card cadastro",
  "aria-label": "Cadastro de usuário"
}
const _hoisted_6 = { class: "register-top" }
const _hoisted_7 = {
  class: "brand",
  href: "#login-user"
}
const _hoisted_8 = ["src"]
const _hoisted_9 = { class: "field-grid" }
const _hoisted_10 = { class: "field" }
const _hoisted_11 = { class: "input-wrap" }
const _hoisted_12 = { class: "field" }
const _hoisted_13 = { class: "input-wrap" }
const _hoisted_14 = { class: "field full" }
const _hoisted_15 = { class: "input-wrap" }
const _hoisted_16 = { class: "field full" }
const _hoisted_17 = { class: "input-wrap" }
const _hoisted_18 = { class: "field" }
const _hoisted_19 = { class: "input-wrap" }
const _hoisted_20 = ["type"]
const _hoisted_21 = ["aria-pressed", "aria-label"]
const _hoisted_22 = { class: "field" }
const _hoisted_23 = { class: "input-wrap" }
const _hoisted_24 = ["type"]
const _hoisted_25 = ["aria-pressed", "aria-label"]
const _hoisted_26 = {
  key: 0,
  class: "error full"
}
const _hoisted_27 = { class: "field full" }
const _hoisted_28 = { class: "input-wrap" }
const _hoisted_29 = ["disabled"]
const _hoisted_30 = { value: "" }
const _hoisted_31 = ["value"]
const _hoisted_32 = {
  key: 0,
  role: "status"
}
const _hoisted_33 = { class: "check terms" }
const _hoisted_34 = ["disabled"]
const _hoisted_35 = {
  key: 1,
  class: "form-message form-message--error",
  role: "status"
}

import { ref, nextTick, onMounted } from '../../vendor/vue.js'
import { api } from '../../services/api.js'
const logo = new URL("../../assets/icons/logo.svg",import.meta.url).href

const componente = {
  __name: 'UserCadastro',
  setup(__props) {

const firstName = ref('')
const lastName = ref('')
const email = ref('')
const phone = ref('')
const password = ref('')
const confirmPassword = ref('')
const institutionalLink = ref('')
const mensagem = ref('')
const acceptedTerms = ref(false)
const showPassword = ref(false)
const showConfirmPassword = ref(false)

const vinculos = ref([])
const enviando = ref(false)
const cadastrado = ref(false)
const tituloConfirmacao = ref(null)
const falhaVinculos = ref(false)
const buscandoVinculos = ref(false)

async function carregarVinculos() {
  buscandoVinculos.value = true
  falhaVinculos.value = false
  try {
    vinculos.value = await api.vinculosCadastro()
    if (!Array.isArray(vinculos.value)) throw new Error('Não foi possível carregar os vínculos.')
  } catch {
    falhaVinculos.value = true
    vinculos.value = []
  } finally {
    buscandoVinculos.value = false
  }
}
onMounted(carregarVinculos)

async function submitRegistration() {
  if (enviando.value || cadastrado.value || password.value !== confirmPassword.value) return
  enviando.value = true
  mensagem.value = ''
  try {
    const resposta = await api.cadastrarUsuario({
      nome: firstName.value, sobrenome: lastName.value, email: email.value,
      telefone: phone.value, senha: password.value, idTipoVinculo: institutionalLink.value || null
    })
    if (!resposta?.usuario?.idUsuario) throw new Error('Não foi possível confirmar o cadastro. Verifique a conexão com a API.')
    cadastrado.value = true
    password.value = ''
    confirmPassword.value = ''
    await nextTick()
    tituloConfirmacao.value?.focus()
  } catch (erro) {
    mensagem.value = erro instanceof TypeError ? 'Não foi possível enviar o cadastro. Tente novamente.' : erro.message
  } finally {
    enviando.value = false
  }
}

return (_ctx, _cache) => {
  return (_openBlock(), _createElementBlock("main", _hoisted_1, [
    _cache[37] || (_cache[37] = _createElementVNode("div", {
      class: "auth-decoration auth-decoration--left",
      "aria-hidden": "true"
    }, null, -1 /* CACHED */)),
    _cache[38] || (_cache[38] = _createElementVNode("div", {
      class: "auth-decoration auth-decoration--right",
      "aria-hidden": "true"
    }, null, -1 /* CACHED */)),
    (cadastrado.value)
      ? (_openBlock(), _createElementBlock("section", _hoisted_2, [
          _createElementVNode("div", _hoisted_3, [
            _createElementVNode("img", {
              src: _unref(logo),
              alt: "",
              class: "brand__symbol"
            }, null, 8 /* PROPS */, _hoisted_4),
            _cache[10] || (_cache[10] = _createElementVNode("span", null, "Planora", -1 /* CACHED */))
          ]),
          _createElementVNode("h1", {
            id: "titulo-confirmacao",
            ref_key: "tituloConfirmacao",
            ref: tituloConfirmacao,
            tabindex: "-1",
            "aria-describedby": "mensagem-confirmacao"
          }, "Cadastro recebido", 512 /* NEED_PATCH */),
          _cache[11] || (_cache[11] = _createElementVNode("p", { id: "mensagem-confirmacao" }, "Sua conta foi criada. Aguarde a ativação para fazer login.", -1 /* CACHED */)),
          _cache[12] || (_cache[12] = _createElementVNode("a", {
            class: "primary-button confirmacao-login",
            href: "#login-user"
          }, "Voltar para o login", -1 /* CACHED */))
        ]))
      : (_openBlock(), _createElementBlock("section", _hoisted_5, [
          _createElementVNode("div", _hoisted_6, [
            _createElementVNode("a", _hoisted_7, [
              _createElementVNode("img", {
                src: _unref(logo),
                alt: "",
                class: "brand__symbol"
              }, null, 8 /* PROPS */, _hoisted_8),
              _cache[13] || (_cache[13] = _createElementVNode("span", null, "Planora", -1 /* CACHED */))
            ]),
            _cache[14] || (_cache[14] = _createElementVNode("a", {
              class: "back-link",
              href: "#login-user"
            }, "← Voltar para o Login", -1 /* CACHED */))
          ]),
          _cache[35] || (_cache[35] = _createElementVNode("header", { class: "intro register-intro" }, [
            _createElementVNode("h1", null, "Crie sua conta no Planora"),
            _createElementVNode("p", null, "Preencha para solicitar seu acesso")
          ], -1 /* CACHED */)),
          _createElementVNode("form", {
            class: "form register-form",
            onSubmit: _withModifiers(submitRegistration, ["prevent"])
          }, [
            _createElementVNode("div", _hoisted_9, [
              _createElementVNode("label", _hoisted_10, [
                _cache[16] || (_cache[16] = _createTextVNode("Nome ", -1 /* CACHED */)),
                _createElementVNode("span", _hoisted_11, [
                  _cache[15] || (_cache[15] = _createElementVNode("svg", { viewBox: "0 0 24 24" }, [
                    _createElementVNode("circle", {
                      cx: "12",
                      cy: "8",
                      r: "4"
                    }),
                    _createElementVNode("path", { d: "M5 21v-2a7 7 0 0 1 14 0v2" })
                  ], -1 /* CACHED */)),
                  _withDirectives(_createElementVNode("input", {
                    "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((firstName).value = $event)),
                    autocomplete: "given-name",
                    placeholder: "Seu nome",
                    required: ""
                  }, null, 512 /* NEED_PATCH */), [
                    [
                      _vModelText,
                      firstName.value,
                      void 0,
                      { trim: true }
                    ]
                  ])
                ])
              ]),
              _createElementVNode("label", _hoisted_12, [
                _cache[18] || (_cache[18] = _createTextVNode("Sobrenome ", -1 /* CACHED */)),
                _createElementVNode("span", _hoisted_13, [
                  _cache[17] || (_cache[17] = _createElementVNode("svg", { viewBox: "0 0 24 24" }, [
                    _createElementVNode("circle", {
                      cx: "12",
                      cy: "8",
                      r: "4"
                    }),
                    _createElementVNode("path", { d: "M5 21v-2a7 7 0 0 1 14 0v2" })
                  ], -1 /* CACHED */)),
                  _withDirectives(_createElementVNode("input", {
                    "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((lastName).value = $event)),
                    autocomplete: "family-name",
                    placeholder: "Seu sobrenome",
                    required: ""
                  }, null, 512 /* NEED_PATCH */), [
                    [
                      _vModelText,
                      lastName.value,
                      void 0,
                      { trim: true }
                    ]
                  ])
                ])
              ]),
              _createElementVNode("label", _hoisted_14, [
                _cache[20] || (_cache[20] = _createTextVNode("E-mail ", -1 /* CACHED */)),
                _createElementVNode("span", _hoisted_15, [
                  _cache[19] || (_cache[19] = _createElementVNode("svg", { viewBox: "0 0 24 24" }, [
                    _createElementVNode("rect", {
                      x: "3",
                      y: "5",
                      width: "18",
                      height: "14",
                      rx: "2"
                    }),
                    _createElementVNode("path", { d: "m4 7 8 6 8-6" })
                  ], -1 /* CACHED */)),
                  _withDirectives(_createElementVNode("input", {
                    "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((email).value = $event)),
                    type: "email",
                    autocapitalize: "none",
                    spellcheck: "false",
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
              _createElementVNode("label", _hoisted_16, [
                _cache[22] || (_cache[22] = _createTextVNode("Telefone (opcional) ", -1 /* CACHED */)),
                _createElementVNode("span", _hoisted_17, [
                  _cache[21] || (_cache[21] = _createElementVNode("svg", { viewBox: "0 0 24 24" }, [
                    _createElementVNode("path", { d: "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.2-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.8 2.1Z" })
                  ], -1 /* CACHED */)),
                  _withDirectives(_createElementVNode("input", {
                    "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((phone).value = $event)),
                    type: "tel",
                    autocomplete: "tel",
                    placeholder: "(00) 00000-0000"
                  }, null, 512 /* NEED_PATCH */), [
                    [_vModelText, phone.value]
                  ])
                ])
              ]),
              _createElementVNode("label", _hoisted_18, [
                _cache[25] || (_cache[25] = _createTextVNode("Senha ", -1 /* CACHED */)),
                _createElementVNode("span", _hoisted_19, [
                  _cache[24] || (_cache[24] = _createElementVNode("svg", { viewBox: "0 0 24 24" }, [
                    _createElementVNode("rect", {
                      x: "4",
                      y: "10",
                      width: "16",
                      height: "11",
                      rx: "2"
                    }),
                    _createElementVNode("path", { d: "M8 10V7a4 4 0 0 1 8 0v3m-4 4v3" })
                  ], -1 /* CACHED */)),
                  _withDirectives(_createElementVNode("input", {
                    "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((password).value = $event)),
                    type: showPassword.value ? 'text' : 'password',
                    autocomplete: "new-password",
                    placeholder: "Crie uma senha",
                    minlength: "8",
                    maxlength: "256",
                    required: ""
                  }, null, 8 /* PROPS */, _hoisted_20), [
                    [_vModelDynamic, password.value]
                  ]),
                  _createElementVNode("button", {
                    class: "eye",
                    type: "button",
                    "aria-pressed": showPassword.value,
                    onClick: _cache[5] || (_cache[5] = $event => (showPassword.value = !showPassword.value)),
                    "aria-label": showPassword.value ? 'Ocultar senha' : 'Mostrar senha'
                  }, [...(_cache[23] || (_cache[23] = [
                    _createElementVNode("svg", { viewBox: "0 0 24 24" }, [
                      _createElementVNode("path", { d: "M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" }),
                      _createElementVNode("circle", {
                        cx: "12",
                        cy: "12",
                        r: "3"
                      })
                    ], -1 /* CACHED */)
                  ]))], 8 /* PROPS */, _hoisted_21)
                ])
              ]),
              _createElementVNode("label", _hoisted_22, [
                _cache[28] || (_cache[28] = _createTextVNode("Confirmar Senha ", -1 /* CACHED */)),
                _createElementVNode("span", _hoisted_23, [
                  _cache[27] || (_cache[27] = _createElementVNode("svg", { viewBox: "0 0 24 24" }, [
                    _createElementVNode("rect", {
                      x: "4",
                      y: "10",
                      width: "16",
                      height: "11",
                      rx: "2"
                    }),
                    _createElementVNode("path", { d: "M8 10V7a4 4 0 0 1 8 0v3m-4 4v3" })
                  ], -1 /* CACHED */)),
                  _withDirectives(_createElementVNode("input", {
                    "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((confirmPassword).value = $event)),
                    type: showConfirmPassword.value ? 'text' : 'password',
                    autocomplete: "new-password",
                    placeholder: "Repita sua senha",
                    minlength: "8",
                    maxlength: "256",
                    required: ""
                  }, null, 8 /* PROPS */, _hoisted_24), [
                    [_vModelDynamic, confirmPassword.value]
                  ]),
                  _createElementVNode("button", {
                    class: "eye",
                    type: "button",
                    "aria-pressed": showConfirmPassword.value,
                    onClick: _cache[7] || (_cache[7] = $event => (showConfirmPassword.value = !showConfirmPassword.value)),
                    "aria-label": showConfirmPassword.value ? 'Ocultar senha' : 'Mostrar senha'
                  }, [...(_cache[26] || (_cache[26] = [
                    _createElementVNode("svg", { viewBox: "0 0 24 24" }, [
                      _createElementVNode("path", { d: "M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" }),
                      _createElementVNode("circle", {
                        cx: "12",
                        cy: "12",
                        r: "3"
                      })
                    ], -1 /* CACHED */)
                  ]))], 8 /* PROPS */, _hoisted_25)
                ])
              ]),
              (confirmPassword.value && password.value !== confirmPassword.value)
                ? (_openBlock(), _createElementBlock("p", _hoisted_26, "As senhas não coincidem."))
                : _createCommentVNode("v-if", true),
              _createElementVNode("label", _hoisted_27, [
                _cache[31] || (_cache[31] = _createTextVNode("Vínculo institucional (opcional) ", -1 /* CACHED */)),
                _createElementVNode("span", _hoisted_28, [
                  _cache[29] || (_cache[29] = _createElementVNode("svg", { viewBox: "0 0 24 24" }, [
                    _createElementVNode("path", { d: "m2 9 10-5 10 5-10 5L2 9Z" }),
                    _createElementVNode("path", { d: "M6 11v5c3.5 3 8.5 3 12 0v-5M22 9v6" })
                  ], -1 /* CACHED */)),
                  _withDirectives(_createElementVNode("select", {
                    "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((institutionalLink).value = $event)),
                    disabled: buscandoVinculos.value || !vinculos.value.length
                  }, [
                    _createElementVNode("option", _hoisted_30, _toDisplayString(buscandoVinculos.value ? 'Carregando vínculos…' : 'Sem vínculo informado'), 1 /* TEXT */),
                    (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(vinculos.value, (vinculo) => {
                      return (_openBlock(), _createElementBlock("option", {
                        key: vinculo.idTipoVinculo,
                        value: vinculo.idTipoVinculo
                      }, _toDisplayString(vinculo.nome), 9 /* TEXT, PROPS */, _hoisted_31))
                    }), 128 /* KEYED_FRAGMENT */))
                  ], 8 /* PROPS */, _hoisted_29), [
                    [_vModelSelect, institutionalLink.value]
                  ]),
                  _cache[30] || (_cache[30] = _createElementVNode("svg", {
                    class: "chevron",
                    viewBox: "0 0 24 24"
                  }, [
                    _createElementVNode("path", { d: "m7 10 5 5 5-5" })
                  ], -1 /* CACHED */))
                ])
              ])
            ]),
            (falhaVinculos.value)
              ? (_openBlock(), _createElementBlock("p", _hoisted_32, [
                  _cache[32] || (_cache[32] = _createTextVNode("Os vínculos estão indisponíveis. Você pode continuar ou ", -1 /* CACHED */)),
                  _createElementVNode("button", {
                    type: "button",
                    onClick: carregarVinculos
                  }, "tentar carregar novamente"),
                  _cache[33] || (_cache[33] = _createTextVNode(".", -1 /* CACHED */))
                ]))
              : _createCommentVNode("v-if", true),
            _createElementVNode("label", _hoisted_33, [
              _withDirectives(_createElementVNode("input", {
                "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((acceptedTerms).value = $event)),
                type: "checkbox",
                required: ""
              }, null, 512 /* NEED_PATCH */), [
                [_vModelCheckbox, acceptedTerms.value]
              ]),
              _cache[34] || (_cache[34] = _createElementVNode("span", null, "Li e concordo com os Termos de Uso", -1 /* CACHED */))
            ]),
            _createElementVNode("button", {
              class: "primary-button submit",
              type: "submit",
              disabled: enviando.value || password.value !== confirmPassword.value
            }, _toDisplayString(enviando.value ? 'Enviando…' : 'Criar Minha Conta'), 9 /* TEXT, PROPS */, _hoisted_34),
            (mensagem.value)
              ? (_openBlock(), _createElementBlock("p", _hoisted_35, _toDisplayString(mensagem.value), 1 /* TEXT */))
              : _createCommentVNode("v-if", true)
          ], 32 /* NEED_HYDRATION */),
          _cache[36] || (_cache[36] = _createElementVNode("footer", { class: "footer" }, [
            _createElementVNode("span", null, "Já possui cadastro? "),
            _createElementVNode("a", { href: "#login-user" }, "Fazer Login")
          ], -1 /* CACHED */))
        ]))
  ]))
}
}

}
componente.__scopeId="data-v-827a5cbc"
export default componente
