import { createElementVNode as _createElementVNode, unref as _unref, withModifiers as _withModifiers, openBlock as _openBlock, createElementBlock as _createElementBlock } from "../../vendor/vue.js"

const _hoisted_1 = { class: "auth-page" }
const _hoisted_2 = {
  class: "auth-card",
  "aria-labelledby": "titulo-login"
}
const _hoisted_3 = {
  class: "brand",
  href: "#login",
  "aria-label": "Planora — início"
}
const _hoisted_4 = ["src"]
const _hoisted_5 = { class: "auth-card__footer" }
const _hoisted_6 = { class: "auth-footer-option" }
const _hoisted_7 = { class: "auth-footer-option" }

const logo = new URL("../../assets/icons/logo.svg",import.meta.url).href
import { useAuth } from '../../stores/auth.js'


const componente = {
  __name: 'LoginAdmin',
  emits: ['navegar'],
  setup(__props, { emit: __emit }) {

const emit = __emit
const auth = useAuth()
async function entrar() {
  await auth.login()
  emit('navegar', 'painel')
}

return (_ctx, _cache) => {
  return (_openBlock(), _createElementBlock("main", _hoisted_1, [
    _cache[8] || (_cache[8] = _createElementVNode("div", {
      class: "auth-decoration auth-decoration--left",
      "aria-hidden": "true"
    }, null, -1 /* CACHED */)),
    _cache[9] || (_cache[9] = _createElementVNode("div", {
      class: "auth-decoration auth-decoration--right",
      "aria-hidden": "true"
    }, null, -1 /* CACHED */)),
    _createElementVNode("section", _hoisted_2, [
      _createElementVNode("a", _hoisted_3, [
        _createElementVNode("img", {
          src: _unref(logo),
          alt: "",
          class: "brand__symbol"
        }, null, 8 /* PROPS */, _hoisted_4),
        _cache[2] || (_cache[2] = _createElementVNode("span", null, "Planora", -1 /* CACHED */))
      ]),
      _cache[6] || (_cache[6] = _createElementVNode("h1", { id: "titulo-login" }, "Acesse sua conta", -1 /* CACHED */)),
      _cache[7] || (_cache[7] = _createElementVNode("p", { class: "auth-card__intro" }, "Explore a área administrativa com dados de exemplo. O acesso é livre.", -1 /* CACHED */)),
      _createElementVNode("div", { class: "auth-form" }, [
        _createElementVNode("button", {
          class: "primary-button",
          type: "button",
          onClick: entrar
        }, "Entrar na demonstração"),
        _cache[3] || (_cache[3] = _createElementVNode("a", {
          class: "demo-recuperacao",
          href: "#recuperacao"
        }, "Ver recuperação de senha", -1 /* CACHED */))
      ]),
      _createElementVNode("div", _hoisted_5, [
        _createElementVNode("div", _hoisted_6, [
          _cache[4] || (_cache[4] = _createElementVNode("span", null, "Ainda não tem uma conta?", -1 /* CACHED */)),
          _createElementVNode("a", {
            href: "#cadastro",
            onClick: _cache[0] || (_cache[0] = _withModifiers($event => (emit('navegar', 'cadastro')), ["prevent"]))
          }, "Cadastre-se aqui")
        ]),
        _createElementVNode("div", _hoisted_7, [
          _cache[5] || (_cache[5] = _createElementVNode("span", null, "Quer acessar como usuário?", -1 /* CACHED */)),
          _createElementVNode("a", {
            href: "#login-user",
            onClick: _cache[1] || (_cache[1] = _withModifiers($event => (emit('navegar', 'login-user')), ["prevent"]))
          }, "Entrar como usuário")
        ])
      ])
    ])
  ]))
}
}

}
componente.__scopeId="data-v-18c188a6"
export default componente
