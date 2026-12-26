import { onRequest as __api_data_js_onRequest } from "/home/claude/repo/functions/api/data.js"
import { onRequest as __api_gh_js_onRequest } from "/home/claude/repo/functions/api/gh.js"
import { onRequest as __api_login_js_onRequest } from "/home/claude/repo/functions/api/login.js"
import { onRequest as __api_shop_js_onRequest } from "/home/claude/repo/functions/api/shop.js"

export const routes = [
    {
      routePath: "/api/data",
      mountPath: "/api",
      method: "",
      middlewares: [],
      modules: [__api_data_js_onRequest],
    },
  {
      routePath: "/api/gh",
      mountPath: "/api",
      method: "",
      middlewares: [],
      modules: [__api_gh_js_onRequest],
    },
  {
      routePath: "/api/login",
      mountPath: "/api",
      method: "",
      middlewares: [],
      modules: [__api_login_js_onRequest],
    },
  {
      routePath: "/api/shop",
      mountPath: "/api",
      method: "",
      middlewares: [],
      modules: [__api_shop_js_onRequest],
    },
  ]