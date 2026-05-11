"use strict";
/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(() => {
var exports = {};
exports.id = "app/api/admin/tickets/route";
exports.ids = ["app/api/admin/tickets/route"];
exports.modules = {

/***/ "@prisma/client":
/*!*********************************!*\
  !*** external "@prisma/client" ***!
  \*********************************/
/***/ ((module) => {

module.exports = require("@prisma/client");

/***/ }),

/***/ "../../client/components/action-async-storage.external":
/*!*******************************************************************************!*\
  !*** external "next/dist/client/components/action-async-storage.external.js" ***!
  \*******************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/client/components/action-async-storage.external.js");

/***/ }),

/***/ "../../client/components/request-async-storage.external":
/*!********************************************************************************!*\
  !*** external "next/dist/client/components/request-async-storage.external.js" ***!
  \********************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/client/components/request-async-storage.external.js");

/***/ }),

/***/ "../../client/components/static-generation-async-storage.external":
/*!******************************************************************************************!*\
  !*** external "next/dist/client/components/static-generation-async-storage.external.js" ***!
  \******************************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/client/components/static-generation-async-storage.external.js");

/***/ }),

/***/ "next/dist/compiled/next-server/app-page.runtime.dev.js":
/*!*************************************************************************!*\
  !*** external "next/dist/compiled/next-server/app-page.runtime.dev.js" ***!
  \*************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/compiled/next-server/app-page.runtime.dev.js");

/***/ }),

/***/ "next/dist/compiled/next-server/app-route.runtime.dev.js":
/*!**************************************************************************!*\
  !*** external "next/dist/compiled/next-server/app-route.runtime.dev.js" ***!
  \**************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/compiled/next-server/app-route.runtime.dev.js");

/***/ }),

/***/ "assert":
/*!*************************!*\
  !*** external "assert" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("assert");

/***/ }),

/***/ "buffer":
/*!*************************!*\
  !*** external "buffer" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("buffer");

/***/ }),

/***/ "crypto":
/*!*************************!*\
  !*** external "crypto" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("crypto");

/***/ }),

/***/ "events":
/*!*************************!*\
  !*** external "events" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("events");

/***/ }),

/***/ "http":
/*!***********************!*\
  !*** external "http" ***!
  \***********************/
/***/ ((module) => {

module.exports = require("http");

/***/ }),

/***/ "https":
/*!************************!*\
  !*** external "https" ***!
  \************************/
/***/ ((module) => {

module.exports = require("https");

/***/ }),

/***/ "querystring":
/*!******************************!*\
  !*** external "querystring" ***!
  \******************************/
/***/ ((module) => {

module.exports = require("querystring");

/***/ }),

/***/ "url":
/*!**********************!*\
  !*** external "url" ***!
  \**********************/
/***/ ((module) => {

module.exports = require("url");

/***/ }),

/***/ "util":
/*!***********************!*\
  !*** external "util" ***!
  \***********************/
/***/ ((module) => {

module.exports = require("util");

/***/ }),

/***/ "zlib":
/*!***********************!*\
  !*** external "zlib" ***!
  \***********************/
/***/ ((module) => {

module.exports = require("zlib");

/***/ }),

/***/ "(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Fadmin%2Ftickets%2Froute&page=%2Fapi%2Fadmin%2Ftickets%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fadmin%2Ftickets%2Froute.ts&appDir=C%3A%5CUsers%5CUser%5CDownloads%5Chelp_desk_system%5Cnextjs_space%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5CUser%5CDownloads%5Chelp_desk_system%5Cnextjs_space&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!":
/*!***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Fadmin%2Ftickets%2Froute&page=%2Fapi%2Fadmin%2Ftickets%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fadmin%2Ftickets%2Froute.ts&appDir=C%3A%5CUsers%5CUser%5CDownloads%5Chelp_desk_system%5Cnextjs_space%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5CUser%5CDownloads%5Chelp_desk_system%5Cnextjs_space&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D! ***!
  \***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   originalPathname: () => (/* binding */ originalPathname),\n/* harmony export */   patchFetch: () => (/* binding */ patchFetch),\n/* harmony export */   requestAsyncStorage: () => (/* binding */ requestAsyncStorage),\n/* harmony export */   routeModule: () => (/* binding */ routeModule),\n/* harmony export */   serverHooks: () => (/* binding */ serverHooks),\n/* harmony export */   staticGenerationAsyncStorage: () => (/* binding */ staticGenerationAsyncStorage)\n/* harmony export */ });\n/* harmony import */ var next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/dist/server/future/route-modules/app-route/module.compiled */ \"(rsc)/./node_modules/next/dist/server/future/route-modules/app-route/module.compiled.js\");\n/* harmony import */ var next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var next_dist_server_future_route_kind__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next/dist/server/future/route-kind */ \"(rsc)/./node_modules/next/dist/server/future/route-kind.js\");\n/* harmony import */ var next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! next/dist/server/lib/patch-fetch */ \"(rsc)/./node_modules/next/dist/server/lib/patch-fetch.js\");\n/* harmony import */ var next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var C_Users_User_Downloads_help_desk_system_nextjs_space_app_api_admin_tickets_route_ts__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./app/api/admin/tickets/route.ts */ \"(rsc)/./app/api/admin/tickets/route.ts\");\n\n\n\n\n// We inject the nextConfigOutput here so that we can use them in the route\n// module.\nconst nextConfigOutput = \"\"\nconst routeModule = new next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__.AppRouteRouteModule({\n    definition: {\n        kind: next_dist_server_future_route_kind__WEBPACK_IMPORTED_MODULE_1__.RouteKind.APP_ROUTE,\n        page: \"/api/admin/tickets/route\",\n        pathname: \"/api/admin/tickets\",\n        filename: \"route\",\n        bundlePath: \"app/api/admin/tickets/route\"\n    },\n    resolvedPagePath: \"C:\\\\Users\\\\User\\\\Downloads\\\\help_desk_system\\\\nextjs_space\\\\app\\\\api\\\\admin\\\\tickets\\\\route.ts\",\n    nextConfigOutput,\n    userland: C_Users_User_Downloads_help_desk_system_nextjs_space_app_api_admin_tickets_route_ts__WEBPACK_IMPORTED_MODULE_3__\n});\n// Pull out the exports that we need to expose from the module. This should\n// be eliminated when we've moved the other routes to the new format. These\n// are used to hook into the route.\nconst { requestAsyncStorage, staticGenerationAsyncStorage, serverHooks } = routeModule;\nconst originalPathname = \"/api/admin/tickets/route\";\nfunction patchFetch() {\n    return (0,next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__.patchFetch)({\n        serverHooks,\n        staticGenerationAsyncStorage\n    });\n}\n\n\n//# sourceMappingURL=app-route.js.map//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9ub2RlX21vZHVsZXMvbmV4dC9kaXN0L2J1aWxkL3dlYnBhY2svbG9hZGVycy9uZXh0LWFwcC1sb2FkZXIuanM/bmFtZT1hcHAlMkZhcGklMkZhZG1pbiUyRnRpY2tldHMlMkZyb3V0ZSZwYWdlPSUyRmFwaSUyRmFkbWluJTJGdGlja2V0cyUyRnJvdXRlJmFwcFBhdGhzPSZwYWdlUGF0aD1wcml2YXRlLW5leHQtYXBwLWRpciUyRmFwaSUyRmFkbWluJTJGdGlja2V0cyUyRnJvdXRlLnRzJmFwcERpcj1DJTNBJTVDVXNlcnMlNUNVc2VyJTVDRG93bmxvYWRzJTVDaGVscF9kZXNrX3N5c3RlbSU1Q25leHRqc19zcGFjZSU1Q2FwcCZwYWdlRXh0ZW5zaW9ucz10c3gmcGFnZUV4dGVuc2lvbnM9dHMmcGFnZUV4dGVuc2lvbnM9anN4JnBhZ2VFeHRlbnNpb25zPWpzJnJvb3REaXI9QyUzQSU1Q1VzZXJzJTVDVXNlciU1Q0Rvd25sb2FkcyU1Q2hlbHBfZGVza19zeXN0ZW0lNUNuZXh0anNfc3BhY2UmaXNEZXY9dHJ1ZSZ0c2NvbmZpZ1BhdGg9dHNjb25maWcuanNvbiZiYXNlUGF0aD0mYXNzZXRQcmVmaXg9Jm5leHRDb25maWdPdXRwdXQ9JnByZWZlcnJlZFJlZ2lvbj0mbWlkZGxld2FyZUNvbmZpZz1lMzAlM0QhIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7OztBQUFzRztBQUN2QztBQUNjO0FBQzhDO0FBQzNIO0FBQ0E7QUFDQTtBQUNBLHdCQUF3QixnSEFBbUI7QUFDM0M7QUFDQSxjQUFjLHlFQUFTO0FBQ3ZCO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FBSztBQUNMO0FBQ0E7QUFDQSxZQUFZO0FBQ1osQ0FBQztBQUNEO0FBQ0E7QUFDQTtBQUNBLFFBQVEsaUVBQWlFO0FBQ3pFO0FBQ0E7QUFDQSxXQUFXLDRFQUFXO0FBQ3RCO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7QUFDdUg7O0FBRXZIIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vYXBwLz8zZWM2Il0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IEFwcFJvdXRlUm91dGVNb2R1bGUgfSBmcm9tIFwibmV4dC9kaXN0L3NlcnZlci9mdXR1cmUvcm91dGUtbW9kdWxlcy9hcHAtcm91dGUvbW9kdWxlLmNvbXBpbGVkXCI7XG5pbXBvcnQgeyBSb3V0ZUtpbmQgfSBmcm9tIFwibmV4dC9kaXN0L3NlcnZlci9mdXR1cmUvcm91dGUta2luZFwiO1xuaW1wb3J0IHsgcGF0Y2hGZXRjaCBhcyBfcGF0Y2hGZXRjaCB9IGZyb20gXCJuZXh0L2Rpc3Qvc2VydmVyL2xpYi9wYXRjaC1mZXRjaFwiO1xuaW1wb3J0ICogYXMgdXNlcmxhbmQgZnJvbSBcIkM6XFxcXFVzZXJzXFxcXFVzZXJcXFxcRG93bmxvYWRzXFxcXGhlbHBfZGVza19zeXN0ZW1cXFxcbmV4dGpzX3NwYWNlXFxcXGFwcFxcXFxhcGlcXFxcYWRtaW5cXFxcdGlja2V0c1xcXFxyb3V0ZS50c1wiO1xuLy8gV2UgaW5qZWN0IHRoZSBuZXh0Q29uZmlnT3V0cHV0IGhlcmUgc28gdGhhdCB3ZSBjYW4gdXNlIHRoZW0gaW4gdGhlIHJvdXRlXG4vLyBtb2R1bGUuXG5jb25zdCBuZXh0Q29uZmlnT3V0cHV0ID0gXCJcIlxuY29uc3Qgcm91dGVNb2R1bGUgPSBuZXcgQXBwUm91dGVSb3V0ZU1vZHVsZSh7XG4gICAgZGVmaW5pdGlvbjoge1xuICAgICAgICBraW5kOiBSb3V0ZUtpbmQuQVBQX1JPVVRFLFxuICAgICAgICBwYWdlOiBcIi9hcGkvYWRtaW4vdGlja2V0cy9yb3V0ZVwiLFxuICAgICAgICBwYXRobmFtZTogXCIvYXBpL2FkbWluL3RpY2tldHNcIixcbiAgICAgICAgZmlsZW5hbWU6IFwicm91dGVcIixcbiAgICAgICAgYnVuZGxlUGF0aDogXCJhcHAvYXBpL2FkbWluL3RpY2tldHMvcm91dGVcIlxuICAgIH0sXG4gICAgcmVzb2x2ZWRQYWdlUGF0aDogXCJDOlxcXFxVc2Vyc1xcXFxVc2VyXFxcXERvd25sb2Fkc1xcXFxoZWxwX2Rlc2tfc3lzdGVtXFxcXG5leHRqc19zcGFjZVxcXFxhcHBcXFxcYXBpXFxcXGFkbWluXFxcXHRpY2tldHNcXFxccm91dGUudHNcIixcbiAgICBuZXh0Q29uZmlnT3V0cHV0LFxuICAgIHVzZXJsYW5kXG59KTtcbi8vIFB1bGwgb3V0IHRoZSBleHBvcnRzIHRoYXQgd2UgbmVlZCB0byBleHBvc2UgZnJvbSB0aGUgbW9kdWxlLiBUaGlzIHNob3VsZFxuLy8gYmUgZWxpbWluYXRlZCB3aGVuIHdlJ3ZlIG1vdmVkIHRoZSBvdGhlciByb3V0ZXMgdG8gdGhlIG5ldyBmb3JtYXQuIFRoZXNlXG4vLyBhcmUgdXNlZCB0byBob29rIGludG8gdGhlIHJvdXRlLlxuY29uc3QgeyByZXF1ZXN0QXN5bmNTdG9yYWdlLCBzdGF0aWNHZW5lcmF0aW9uQXN5bmNTdG9yYWdlLCBzZXJ2ZXJIb29rcyB9ID0gcm91dGVNb2R1bGU7XG5jb25zdCBvcmlnaW5hbFBhdGhuYW1lID0gXCIvYXBpL2FkbWluL3RpY2tldHMvcm91dGVcIjtcbmZ1bmN0aW9uIHBhdGNoRmV0Y2goKSB7XG4gICAgcmV0dXJuIF9wYXRjaEZldGNoKHtcbiAgICAgICAgc2VydmVySG9va3MsXG4gICAgICAgIHN0YXRpY0dlbmVyYXRpb25Bc3luY1N0b3JhZ2VcbiAgICB9KTtcbn1cbmV4cG9ydCB7IHJvdXRlTW9kdWxlLCByZXF1ZXN0QXN5bmNTdG9yYWdlLCBzdGF0aWNHZW5lcmF0aW9uQXN5bmNTdG9yYWdlLCBzZXJ2ZXJIb29rcywgb3JpZ2luYWxQYXRobmFtZSwgcGF0Y2hGZXRjaCwgIH07XG5cbi8vIyBzb3VyY2VNYXBwaW5nVVJMPWFwcC1yb3V0ZS5qcy5tYXAiXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Fadmin%2Ftickets%2Froute&page=%2Fapi%2Fadmin%2Ftickets%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fadmin%2Ftickets%2Froute.ts&appDir=C%3A%5CUsers%5CUser%5CDownloads%5Chelp_desk_system%5Cnextjs_space%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5CUser%5CDownloads%5Chelp_desk_system%5Cnextjs_space&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!\n");

/***/ }),

/***/ "(rsc)/./app/api/admin/tickets/route.ts":
/*!****************************************!*\
  !*** ./app/api/admin/tickets/route.ts ***!
  \****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   GET: () => (/* binding */ GET),\n/* harmony export */   dynamic: () => (/* binding */ dynamic)\n/* harmony export */ });\n/* harmony import */ var next_server__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/server */ \"(rsc)/./node_modules/next/dist/api/server.js\");\n/* harmony import */ var next_auth__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next-auth */ \"(rsc)/./node_modules/next-auth/index.js\");\n/* harmony import */ var next_auth__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(next_auth__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _lib_auth__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/lib/auth */ \"(rsc)/./lib/auth.ts\");\n/* harmony import */ var _lib_db__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/lib/db */ \"(rsc)/./lib/db.ts\");\n/* harmony import */ var _lib_ticket_utils__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/lib/ticket-utils */ \"(rsc)/./lib/ticket-utils.ts\");\n\n\n\n\n\nconst dynamic = \"force-dynamic\";\nasync function GET(req) {\n    const session = await (0,next_auth__WEBPACK_IMPORTED_MODULE_1__.getServerSession)(_lib_auth__WEBPACK_IMPORTED_MODULE_2__.authOptions);\n    if (!session?.user) {\n        return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n            error: \"N\\xe3o autorizado.\"\n        }, {\n            status: 401\n        });\n    }\n    try {\n        const { searchParams } = new URL(req.url);\n        const status = searchParams.get(\"status\") ?? \"\";\n        const tipo = searchParams.get(\"tipo\") ?? \"\";\n        const q = (searchParams.get(\"q\") ?? \"\").trim();\n        const where = {};\n        if (status && status !== \"todos\") {\n            where.status = status;\n        }\n        if (tipo && tipo !== \"todos\") {\n            where.tipo = tipo;\n        }\n        if (q) {\n            const digits = (0,_lib_ticket_utils__WEBPACK_IMPORTED_MODULE_4__.onlyDigits)(q);\n            const ors = [\n                {\n                    protocolo: {\n                        contains: q,\n                        mode: \"insensitive\"\n                    }\n                },\n                {\n                    nome: {\n                        contains: q,\n                        mode: \"insensitive\"\n                    }\n                },\n                {\n                    email: {\n                        contains: q,\n                        mode: \"insensitive\"\n                    }\n                }\n            ];\n            if (digits.length > 0) {\n                ors.push({\n                    cpfCnpj: {\n                        contains: digits\n                    }\n                });\n            }\n            where.OR = ors;\n        }\n        const tickets = await _lib_db__WEBPACK_IMPORTED_MODULE_3__.prisma.ticket.findMany({\n            where,\n            orderBy: {\n                createdAt: \"desc\"\n            },\n            take: 500,\n            include: {\n                _count: {\n                    select: {\n                        attachments: true,\n                        history: true\n                    }\n                }\n            }\n        });\n        // Achata o _count para fields diretos: attachmentsCount, historyCount\n        const shaped = tickets.map((t)=>{\n            const { _count, ...rest } = t;\n            return {\n                ...rest,\n                attachmentsCount: _count?.attachments ?? 0,\n                historyCount: _count?.history ?? 0\n            };\n        });\n        return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n            tickets: shaped\n        });\n    } catch (err) {\n        console.error(\"list tickets error:\", err);\n        return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n            error: \"Erro ao carregar chamados.\"\n        }, {\n            status: 500\n        });\n    }\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9hcHAvYXBpL2FkbWluL3RpY2tldHMvcm91dGUudHMiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7QUFBd0Q7QUFDWDtBQUNKO0FBQ1A7QUFDYztBQUV6QyxNQUFNSyxVQUFVLGdCQUFnQjtBQUVoQyxlQUFlQyxJQUFJQyxHQUFnQjtJQUN4QyxNQUFNQyxVQUFVLE1BQU1QLDJEQUFnQkEsQ0FBQ0Msa0RBQVdBO0lBQ2xELElBQUksQ0FBQ00sU0FBU0MsTUFBTTtRQUNsQixPQUFPVCxxREFBWUEsQ0FBQ1UsSUFBSSxDQUFDO1lBQUVDLE9BQU87UUFBa0IsR0FBRztZQUFFQyxRQUFRO1FBQUk7SUFDdkU7SUFFQSxJQUFJO1FBQ0YsTUFBTSxFQUFFQyxZQUFZLEVBQUUsR0FBRyxJQUFJQyxJQUFJUCxJQUFJUSxHQUFHO1FBQ3hDLE1BQU1ILFNBQVNDLGFBQWFHLEdBQUcsQ0FBQyxhQUFhO1FBQzdDLE1BQU1DLE9BQU9KLGFBQWFHLEdBQUcsQ0FBQyxXQUFXO1FBQ3pDLE1BQU1FLElBQUksQ0FBQ0wsYUFBYUcsR0FBRyxDQUFDLFFBQVEsRUFBQyxFQUFHRyxJQUFJO1FBRTVDLE1BQU1DLFFBQWEsQ0FBQztRQUNwQixJQUFJUixVQUFVQSxXQUFXLFNBQVM7WUFDaENRLE1BQU1SLE1BQU0sR0FBR0E7UUFDakI7UUFDQSxJQUFJSyxRQUFRQSxTQUFTLFNBQVM7WUFDNUJHLE1BQU1ILElBQUksR0FBR0E7UUFDZjtRQUNBLElBQUlDLEdBQUc7WUFDTCxNQUFNRyxTQUFTakIsNkRBQVVBLENBQUNjO1lBQzFCLE1BQU1JLE1BQWE7Z0JBQ2pCO29CQUFFQyxXQUFXO3dCQUFFQyxVQUFVTjt3QkFBR08sTUFBTTtvQkFBYztnQkFBRTtnQkFDbEQ7b0JBQUVDLE1BQU07d0JBQUVGLFVBQVVOO3dCQUFHTyxNQUFNO29CQUFjO2dCQUFFO2dCQUM3QztvQkFBRUUsT0FBTzt3QkFBRUgsVUFBVU47d0JBQUdPLE1BQU07b0JBQWM7Z0JBQUU7YUFDL0M7WUFDRCxJQUFJSixPQUFPTyxNQUFNLEdBQUcsR0FBRztnQkFDckJOLElBQUlPLElBQUksQ0FBQztvQkFBRUMsU0FBUzt3QkFBRU4sVUFBVUg7b0JBQU87Z0JBQUU7WUFDM0M7WUFDQUQsTUFBTVcsRUFBRSxHQUFHVDtRQUNiO1FBRUEsTUFBTVUsVUFBVSxNQUFNN0IsMkNBQU1BLENBQUM4QixNQUFNLENBQUNDLFFBQVEsQ0FBQztZQUMzQ2Q7WUFDQWUsU0FBUztnQkFBRUMsV0FBVztZQUFPO1lBQzdCQyxNQUFNO1lBQ05DLFNBQVM7Z0JBQ1BDLFFBQVE7b0JBQUVDLFFBQVE7d0JBQUVDLGFBQWE7d0JBQU1DLFNBQVM7b0JBQUs7Z0JBQUU7WUFDekQ7UUFDRjtRQUVBLHNFQUFzRTtRQUN0RSxNQUFNQyxTQUFTWCxRQUFRWSxHQUFHLENBQUMsQ0FBQ0M7WUFDMUIsTUFBTSxFQUFFTixNQUFNLEVBQUUsR0FBR08sTUFBTSxHQUFHRDtZQUc1QixPQUFPO2dCQUNMLEdBQUdDLElBQUk7Z0JBQ1BDLGtCQUFrQlIsUUFBUUUsZUFBZTtnQkFDekNPLGNBQWNULFFBQVFHLFdBQVc7WUFDbkM7UUFDRjtRQUVBLE9BQU8xQyxxREFBWUEsQ0FBQ1UsSUFBSSxDQUFDO1lBQUVzQixTQUFTVztRQUFPO0lBQzdDLEVBQUUsT0FBT00sS0FBSztRQUNaQyxRQUFRdkMsS0FBSyxDQUFDLHVCQUF1QnNDO1FBQ3JDLE9BQU9qRCxxREFBWUEsQ0FBQ1UsSUFBSSxDQUN0QjtZQUFFQyxPQUFPO1FBQTZCLEdBQ3RDO1lBQUVDLFFBQVE7UUFBSTtJQUVsQjtBQUNGIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vYXBwLy4vYXBwL2FwaS9hZG1pbi90aWNrZXRzL3JvdXRlLnRzP2YyZmEiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgTmV4dFJlcXVlc3QsIE5leHRSZXNwb25zZSB9IGZyb20gJ25leHQvc2VydmVyJztcbmltcG9ydCB7IGdldFNlcnZlclNlc3Npb24gfSBmcm9tICduZXh0LWF1dGgnO1xuaW1wb3J0IHsgYXV0aE9wdGlvbnMgfSBmcm9tICdAL2xpYi9hdXRoJztcbmltcG9ydCB7IHByaXNtYSB9IGZyb20gJ0AvbGliL2RiJztcbmltcG9ydCB7IG9ubHlEaWdpdHMgfSBmcm9tICdAL2xpYi90aWNrZXQtdXRpbHMnO1xuXG5leHBvcnQgY29uc3QgZHluYW1pYyA9ICdmb3JjZS1keW5hbWljJztcblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIEdFVChyZXE6IE5leHRSZXF1ZXN0KSB7XG4gIGNvbnN0IHNlc3Npb24gPSBhd2FpdCBnZXRTZXJ2ZXJTZXNzaW9uKGF1dGhPcHRpb25zKTtcbiAgaWYgKCFzZXNzaW9uPy51c2VyKSB7XG4gICAgcmV0dXJuIE5leHRSZXNwb25zZS5qc29uKHsgZXJyb3I6ICdOw6NvIGF1dG9yaXphZG8uJyB9LCB7IHN0YXR1czogNDAxIH0pO1xuICB9XG5cbiAgdHJ5IHtcbiAgICBjb25zdCB7IHNlYXJjaFBhcmFtcyB9ID0gbmV3IFVSTChyZXEudXJsKTtcbiAgICBjb25zdCBzdGF0dXMgPSBzZWFyY2hQYXJhbXMuZ2V0KCdzdGF0dXMnKSA/PyAnJztcbiAgICBjb25zdCB0aXBvID0gc2VhcmNoUGFyYW1zLmdldCgndGlwbycpID8/ICcnO1xuICAgIGNvbnN0IHEgPSAoc2VhcmNoUGFyYW1zLmdldCgncScpID8/ICcnKS50cmltKCk7XG5cbiAgICBjb25zdCB3aGVyZTogYW55ID0ge307XG4gICAgaWYgKHN0YXR1cyAmJiBzdGF0dXMgIT09ICd0b2RvcycpIHtcbiAgICAgIHdoZXJlLnN0YXR1cyA9IHN0YXR1cztcbiAgICB9XG4gICAgaWYgKHRpcG8gJiYgdGlwbyAhPT0gJ3RvZG9zJykge1xuICAgICAgd2hlcmUudGlwbyA9IHRpcG87XG4gICAgfVxuICAgIGlmIChxKSB7XG4gICAgICBjb25zdCBkaWdpdHMgPSBvbmx5RGlnaXRzKHEpO1xuICAgICAgY29uc3Qgb3JzOiBhbnlbXSA9IFtcbiAgICAgICAgeyBwcm90b2NvbG86IHsgY29udGFpbnM6IHEsIG1vZGU6ICdpbnNlbnNpdGl2ZScgfSB9LFxuICAgICAgICB7IG5vbWU6IHsgY29udGFpbnM6IHEsIG1vZGU6ICdpbnNlbnNpdGl2ZScgfSB9LFxuICAgICAgICB7IGVtYWlsOiB7IGNvbnRhaW5zOiBxLCBtb2RlOiAnaW5zZW5zaXRpdmUnIH0gfSxcbiAgICAgIF07XG4gICAgICBpZiAoZGlnaXRzLmxlbmd0aCA+IDApIHtcbiAgICAgICAgb3JzLnB1c2goeyBjcGZDbnBqOiB7IGNvbnRhaW5zOiBkaWdpdHMgfSB9KTtcbiAgICAgIH1cbiAgICAgIHdoZXJlLk9SID0gb3JzO1xuICAgIH1cblxuICAgIGNvbnN0IHRpY2tldHMgPSBhd2FpdCBwcmlzbWEudGlja2V0LmZpbmRNYW55KHtcbiAgICAgIHdoZXJlLFxuICAgICAgb3JkZXJCeTogeyBjcmVhdGVkQXQ6ICdkZXNjJyB9LFxuICAgICAgdGFrZTogNTAwLFxuICAgICAgaW5jbHVkZToge1xuICAgICAgICBfY291bnQ6IHsgc2VsZWN0OiB7IGF0dGFjaG1lbnRzOiB0cnVlLCBoaXN0b3J5OiB0cnVlIH0gfSxcbiAgICAgIH0sXG4gICAgfSk7XG5cbiAgICAvLyBBY2hhdGEgbyBfY291bnQgcGFyYSBmaWVsZHMgZGlyZXRvczogYXR0YWNobWVudHNDb3VudCwgaGlzdG9yeUNvdW50XG4gICAgY29uc3Qgc2hhcGVkID0gdGlja2V0cy5tYXAoKHQ6IFJlY29yZDxzdHJpbmcsIHVua25vd24+KSA9PiB7XG4gICAgICBjb25zdCB7IF9jb3VudCwgLi4ucmVzdCB9ID0gdCBhcyB0eXBlb2YgdCAmIHtcbiAgICAgICAgX2NvdW50PzogeyBhdHRhY2htZW50czogbnVtYmVyOyBoaXN0b3J5OiBudW1iZXIgfTtcbiAgICAgIH07XG4gICAgICByZXR1cm4ge1xuICAgICAgICAuLi5yZXN0LFxuICAgICAgICBhdHRhY2htZW50c0NvdW50OiBfY291bnQ/LmF0dGFjaG1lbnRzID8/IDAsXG4gICAgICAgIGhpc3RvcnlDb3VudDogX2NvdW50Py5oaXN0b3J5ID8/IDAsXG4gICAgICB9O1xuICAgIH0pO1xuXG4gICAgcmV0dXJuIE5leHRSZXNwb25zZS5qc29uKHsgdGlja2V0czogc2hhcGVkIH0pO1xuICB9IGNhdGNoIChlcnIpIHtcbiAgICBjb25zb2xlLmVycm9yKCdsaXN0IHRpY2tldHMgZXJyb3I6JywgZXJyKTtcbiAgICByZXR1cm4gTmV4dFJlc3BvbnNlLmpzb24oXG4gICAgICB7IGVycm9yOiAnRXJybyBhbyBjYXJyZWdhciBjaGFtYWRvcy4nIH0sXG4gICAgICB7IHN0YXR1czogNTAwIH0sXG4gICAgKTtcbiAgfVxufVxuIl0sIm5hbWVzIjpbIk5leHRSZXNwb25zZSIsImdldFNlcnZlclNlc3Npb24iLCJhdXRoT3B0aW9ucyIsInByaXNtYSIsIm9ubHlEaWdpdHMiLCJkeW5hbWljIiwiR0VUIiwicmVxIiwic2Vzc2lvbiIsInVzZXIiLCJqc29uIiwiZXJyb3IiLCJzdGF0dXMiLCJzZWFyY2hQYXJhbXMiLCJVUkwiLCJ1cmwiLCJnZXQiLCJ0aXBvIiwicSIsInRyaW0iLCJ3aGVyZSIsImRpZ2l0cyIsIm9ycyIsInByb3RvY29sbyIsImNvbnRhaW5zIiwibW9kZSIsIm5vbWUiLCJlbWFpbCIsImxlbmd0aCIsInB1c2giLCJjcGZDbnBqIiwiT1IiLCJ0aWNrZXRzIiwidGlja2V0IiwiZmluZE1hbnkiLCJvcmRlckJ5IiwiY3JlYXRlZEF0IiwidGFrZSIsImluY2x1ZGUiLCJfY291bnQiLCJzZWxlY3QiLCJhdHRhY2htZW50cyIsImhpc3RvcnkiLCJzaGFwZWQiLCJtYXAiLCJ0IiwicmVzdCIsImF0dGFjaG1lbnRzQ291bnQiLCJoaXN0b3J5Q291bnQiLCJlcnIiLCJjb25zb2xlIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(rsc)/./app/api/admin/tickets/route.ts\n");

/***/ }),

/***/ "(rsc)/./lib/auth.ts":
/*!*********************!*\
  !*** ./lib/auth.ts ***!
  \*********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   authOptions: () => (/* binding */ authOptions)\n/* harmony export */ });\n/* harmony import */ var next_auth_providers_credentials__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next-auth/providers/credentials */ \"(rsc)/./node_modules/next-auth/providers/credentials.js\");\n/* harmony import */ var _next_auth_prisma_adapter__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @next-auth/prisma-adapter */ \"(rsc)/./node_modules/@next-auth/prisma-adapter/dist/index.js\");\n/* harmony import */ var bcryptjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! bcryptjs */ \"(rsc)/./node_modules/bcryptjs/index.js\");\n/* harmony import */ var bcryptjs__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(bcryptjs__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _lib_db__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/lib/db */ \"(rsc)/./lib/db.ts\");\n\n\n\n\nconst authOptions = {\n    adapter: (0,_next_auth_prisma_adapter__WEBPACK_IMPORTED_MODULE_1__.PrismaAdapter)(_lib_db__WEBPACK_IMPORTED_MODULE_3__.prisma),\n    providers: [\n        (0,next_auth_providers_credentials__WEBPACK_IMPORTED_MODULE_0__[\"default\"])({\n            name: \"credentials\",\n            credentials: {\n                email: {\n                    label: \"Email\",\n                    type: \"email\"\n                },\n                password: {\n                    label: \"Senha\",\n                    type: \"password\"\n                }\n            },\n            async authorize (credentials) {\n                if (!credentials?.email || !credentials?.password) {\n                    return null;\n                }\n                const user = await _lib_db__WEBPACK_IMPORTED_MODULE_3__.prisma.user.findUnique({\n                    where: {\n                        email: credentials.email.toLowerCase()\n                    }\n                });\n                if (!user) return null;\n                const ok = await bcryptjs__WEBPACK_IMPORTED_MODULE_2___default().compare(credentials.password, user.password);\n                if (!ok) return null;\n                return {\n                    id: user.id,\n                    email: user.email,\n                    name: user.name ?? undefined,\n                    role: user.role\n                };\n            }\n        })\n    ],\n    session: {\n        strategy: \"jwt\"\n    },\n    pages: {\n        signIn: \"/admin/login\"\n    },\n    callbacks: {\n        async jwt ({ token, user }) {\n            if (user) {\n                token.id = user.id;\n                token.role = user.role;\n            }\n            return token;\n        },\n        async session ({ session, token }) {\n            if (session.user) {\n                session.user.id = token.id;\n                session.user.role = token.role;\n            }\n            return session;\n        }\n    },\n    secret: process.env.NEXTAUTH_SECRET\n};\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9saWIvYXV0aC50cyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7QUFDa0U7QUFDUjtBQUM1QjtBQUNJO0FBRTNCLE1BQU1JLGNBQStCO0lBQzFDQyxTQUFTSix3RUFBYUEsQ0FBQ0UsMkNBQU1BO0lBQzdCRyxXQUFXO1FBQ1ROLDJFQUFtQkEsQ0FBQztZQUNsQk8sTUFBTTtZQUNOQyxhQUFhO2dCQUNYQyxPQUFPO29CQUFFQyxPQUFPO29CQUFTQyxNQUFNO2dCQUFRO2dCQUN2Q0MsVUFBVTtvQkFBRUYsT0FBTztvQkFBU0MsTUFBTTtnQkFBVztZQUMvQztZQUNBLE1BQU1FLFdBQVVMLFdBQVc7Z0JBQ3pCLElBQUksQ0FBQ0EsYUFBYUMsU0FBUyxDQUFDRCxhQUFhSSxVQUFVO29CQUNqRCxPQUFPO2dCQUNUO2dCQUNBLE1BQU1FLE9BQU8sTUFBTVgsMkNBQU1BLENBQUNXLElBQUksQ0FBQ0MsVUFBVSxDQUFDO29CQUN4Q0MsT0FBTzt3QkFBRVAsT0FBT0QsWUFBWUMsS0FBSyxDQUFDUSxXQUFXO29CQUFHO2dCQUNsRDtnQkFDQSxJQUFJLENBQUNILE1BQU0sT0FBTztnQkFDbEIsTUFBTUksS0FBSyxNQUFNaEIsdURBQWMsQ0FBQ00sWUFBWUksUUFBUSxFQUFFRSxLQUFLRixRQUFRO2dCQUNuRSxJQUFJLENBQUNNLElBQUksT0FBTztnQkFDaEIsT0FBTztvQkFDTEUsSUFBSU4sS0FBS00sRUFBRTtvQkFDWFgsT0FBT0ssS0FBS0wsS0FBSztvQkFDakJGLE1BQU1PLEtBQUtQLElBQUksSUFBSWM7b0JBQ25CQyxNQUFNUixLQUFLUSxJQUFJO2dCQUNqQjtZQUNGO1FBQ0Y7S0FDRDtJQUNEQyxTQUFTO1FBQ1BDLFVBQVU7SUFDWjtJQUNBQyxPQUFPO1FBQ0xDLFFBQVE7SUFDVjtJQUNBQyxXQUFXO1FBQ1QsTUFBTUMsS0FBSSxFQUFFQyxLQUFLLEVBQUVmLElBQUksRUFBRTtZQUN2QixJQUFJQSxNQUFNO2dCQUNSZSxNQUFNVCxFQUFFLEdBQUcsS0FBY0EsRUFBRTtnQkFDM0JTLE1BQU1QLElBQUksR0FBRyxLQUFjQSxJQUFJO1lBQ2pDO1lBQ0EsT0FBT087UUFDVDtRQUNBLE1BQU1OLFNBQVEsRUFBRUEsT0FBTyxFQUFFTSxLQUFLLEVBQUU7WUFDOUIsSUFBSU4sUUFBUVQsSUFBSSxFQUFFO2dCQUNoQlMsUUFBUVQsSUFBSSxDQUFDTSxFQUFFLEdBQUdTLE1BQU1ULEVBQUU7Z0JBQzFCRyxRQUFRVCxJQUFJLENBQUNRLElBQUksR0FBR08sTUFBTVAsSUFBSTtZQUNoQztZQUNBLE9BQU9DO1FBQ1Q7SUFDRjtJQUNBTyxRQUFRQyxRQUFRQyxHQUFHLENBQUNDLGVBQWU7QUFDckMsRUFBRSIsInNvdXJjZXMiOlsid2VicGFjazovL2FwcC8uL2xpYi9hdXRoLnRzP2JmN2UiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgTmV4dEF1dGhPcHRpb25zIH0gZnJvbSAnbmV4dC1hdXRoJztcbmltcG9ydCBDcmVkZW50aWFsc1Byb3ZpZGVyIGZyb20gJ25leHQtYXV0aC9wcm92aWRlcnMvY3JlZGVudGlhbHMnO1xuaW1wb3J0IHsgUHJpc21hQWRhcHRlciB9IGZyb20gJ0BuZXh0LWF1dGgvcHJpc21hLWFkYXB0ZXInO1xuaW1wb3J0IGJjcnlwdCBmcm9tICdiY3J5cHRqcyc7XG5pbXBvcnQgeyBwcmlzbWEgfSBmcm9tICdAL2xpYi9kYic7XG5cbmV4cG9ydCBjb25zdCBhdXRoT3B0aW9uczogTmV4dEF1dGhPcHRpb25zID0ge1xuICBhZGFwdGVyOiBQcmlzbWFBZGFwdGVyKHByaXNtYSkgYXMgYW55LFxuICBwcm92aWRlcnM6IFtcbiAgICBDcmVkZW50aWFsc1Byb3ZpZGVyKHtcbiAgICAgIG5hbWU6ICdjcmVkZW50aWFscycsXG4gICAgICBjcmVkZW50aWFsczoge1xuICAgICAgICBlbWFpbDogeyBsYWJlbDogJ0VtYWlsJywgdHlwZTogJ2VtYWlsJyB9LFxuICAgICAgICBwYXNzd29yZDogeyBsYWJlbDogJ1NlbmhhJywgdHlwZTogJ3Bhc3N3b3JkJyB9LFxuICAgICAgfSxcbiAgICAgIGFzeW5jIGF1dGhvcml6ZShjcmVkZW50aWFscykge1xuICAgICAgICBpZiAoIWNyZWRlbnRpYWxzPy5lbWFpbCB8fCAhY3JlZGVudGlhbHM/LnBhc3N3b3JkKSB7XG4gICAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgdXNlciA9IGF3YWl0IHByaXNtYS51c2VyLmZpbmRVbmlxdWUoe1xuICAgICAgICAgIHdoZXJlOiB7IGVtYWlsOiBjcmVkZW50aWFscy5lbWFpbC50b0xvd2VyQ2FzZSgpIH0sXG4gICAgICAgIH0pO1xuICAgICAgICBpZiAoIXVzZXIpIHJldHVybiBudWxsO1xuICAgICAgICBjb25zdCBvayA9IGF3YWl0IGJjcnlwdC5jb21wYXJlKGNyZWRlbnRpYWxzLnBhc3N3b3JkLCB1c2VyLnBhc3N3b3JkKTtcbiAgICAgICAgaWYgKCFvaykgcmV0dXJuIG51bGw7XG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgaWQ6IHVzZXIuaWQsXG4gICAgICAgICAgZW1haWw6IHVzZXIuZW1haWwsXG4gICAgICAgICAgbmFtZTogdXNlci5uYW1lID8/IHVuZGVmaW5lZCxcbiAgICAgICAgICByb2xlOiB1c2VyLnJvbGUsXG4gICAgICAgIH07XG4gICAgICB9LFxuICAgIH0pLFxuICBdLFxuICBzZXNzaW9uOiB7XG4gICAgc3RyYXRlZ3k6ICdqd3QnLFxuICB9LFxuICBwYWdlczoge1xuICAgIHNpZ25JbjogJy9hZG1pbi9sb2dpbicsXG4gIH0sXG4gIGNhbGxiYWNrczoge1xuICAgIGFzeW5jIGp3dCh7IHRva2VuLCB1c2VyIH0pIHtcbiAgICAgIGlmICh1c2VyKSB7XG4gICAgICAgIHRva2VuLmlkID0gKHVzZXIgYXMgYW55KS5pZDtcbiAgICAgICAgdG9rZW4ucm9sZSA9ICh1c2VyIGFzIGFueSkucm9sZTtcbiAgICAgIH1cbiAgICAgIHJldHVybiB0b2tlbjtcbiAgICB9LFxuICAgIGFzeW5jIHNlc3Npb24oeyBzZXNzaW9uLCB0b2tlbiB9KSB7XG4gICAgICBpZiAoc2Vzc2lvbi51c2VyKSB7XG4gICAgICAgIHNlc3Npb24udXNlci5pZCA9IHRva2VuLmlkIGFzIHN0cmluZztcbiAgICAgICAgc2Vzc2lvbi51c2VyLnJvbGUgPSB0b2tlbi5yb2xlIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIHJldHVybiBzZXNzaW9uO1xuICAgIH0sXG4gIH0sXG4gIHNlY3JldDogcHJvY2Vzcy5lbnYuTkVYVEFVVEhfU0VDUkVULFxufTtcbiJdLCJuYW1lcyI6WyJDcmVkZW50aWFsc1Byb3ZpZGVyIiwiUHJpc21hQWRhcHRlciIsImJjcnlwdCIsInByaXNtYSIsImF1dGhPcHRpb25zIiwiYWRhcHRlciIsInByb3ZpZGVycyIsIm5hbWUiLCJjcmVkZW50aWFscyIsImVtYWlsIiwibGFiZWwiLCJ0eXBlIiwicGFzc3dvcmQiLCJhdXRob3JpemUiLCJ1c2VyIiwiZmluZFVuaXF1ZSIsIndoZXJlIiwidG9Mb3dlckNhc2UiLCJvayIsImNvbXBhcmUiLCJpZCIsInVuZGVmaW5lZCIsInJvbGUiLCJzZXNzaW9uIiwic3RyYXRlZ3kiLCJwYWdlcyIsInNpZ25JbiIsImNhbGxiYWNrcyIsImp3dCIsInRva2VuIiwic2VjcmV0IiwicHJvY2VzcyIsImVudiIsIk5FWFRBVVRIX1NFQ1JFVCJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(rsc)/./lib/auth.ts\n");

/***/ }),

/***/ "(rsc)/./lib/db.ts":
/*!*******************!*\
  !*** ./lib/db.ts ***!
  \*******************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   prisma: () => (/* binding */ prisma)\n/* harmony export */ });\n/* harmony import */ var _prisma_client__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @prisma/client */ \"@prisma/client\");\n/* harmony import */ var _prisma_client__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_prisma_client__WEBPACK_IMPORTED_MODULE_0__);\n\nconst globalForPrisma = globalThis;\nconst prisma = globalForPrisma.prisma ?? new _prisma_client__WEBPACK_IMPORTED_MODULE_0__.PrismaClient();\nif (true) globalForPrisma.prisma = prisma;\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9saWIvZGIudHMiLCJtYXBwaW5ncyI6Ijs7Ozs7O0FBQTZDO0FBRTdDLE1BQU1DLGtCQUFrQkM7QUFJakIsTUFBTUMsU0FBU0YsZ0JBQWdCRSxNQUFNLElBQUksSUFBSUgsd0RBQVlBLEdBQUU7QUFFbEUsSUFBSUksSUFBeUIsRUFBY0gsZ0JBQWdCRSxNQUFNLEdBQUdBIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vYXBwLy4vbGliL2RiLnRzPzFkZjAiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgUHJpc21hQ2xpZW50IH0gZnJvbSAnQHByaXNtYS9jbGllbnQnXG5cbmNvbnN0IGdsb2JhbEZvclByaXNtYSA9IGdsb2JhbFRoaXMgYXMgdW5rbm93biBhcyB7XG4gIHByaXNtYTogUHJpc21hQ2xpZW50IHwgdW5kZWZpbmVkXG59XG5cbmV4cG9ydCBjb25zdCBwcmlzbWEgPSBnbG9iYWxGb3JQcmlzbWEucHJpc21hID8/IG5ldyBQcmlzbWFDbGllbnQoKVxuXG5pZiAocHJvY2Vzcy5lbnYuTk9ERV9FTlYgIT09ICdwcm9kdWN0aW9uJykgZ2xvYmFsRm9yUHJpc21hLnByaXNtYSA9IHByaXNtYVxuIl0sIm5hbWVzIjpbIlByaXNtYUNsaWVudCIsImdsb2JhbEZvclByaXNtYSIsImdsb2JhbFRoaXMiLCJwcmlzbWEiLCJwcm9jZXNzIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(rsc)/./lib/db.ts\n");

/***/ }),

/***/ "(rsc)/./lib/ticket-utils.ts":
/*!*****************************!*\
  !*** ./lib/ticket-utils.ts ***!
  \*****************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   STATUS_LIST: () => (/* binding */ STATUS_LIST),\n/* harmony export */   TIPOS_SOLICITACAO: () => (/* binding */ TIPOS_SOLICITACAO),\n/* harmony export */   formatCpfCnpj: () => (/* binding */ formatCpfCnpj),\n/* harmony export */   isValidCpfCnpj: () => (/* binding */ isValidCpfCnpj),\n/* harmony export */   isValidEmail: () => (/* binding */ isValidEmail),\n/* harmony export */   isValidStatus: () => (/* binding */ isValidStatus),\n/* harmony export */   isValidTipo: () => (/* binding */ isValidTipo),\n/* harmony export */   onlyDigits: () => (/* binding */ onlyDigits),\n/* harmony export */   statusBadgeClasses: () => (/* binding */ statusBadgeClasses),\n/* harmony export */   statusChartColor: () => (/* binding */ statusChartColor),\n/* harmony export */   tipoChartColor: () => (/* binding */ tipoChartColor)\n/* harmony export */ });\nconst TIPOS_SOLICITACAO = [\n    \"D\\xfavida\",\n    \"Erro\",\n    \"Cadastro\",\n    \"Pagamentos\",\n    \"Acesso\"\n];\nconst STATUS_LIST = [\n    \"Aberto\",\n    \"Em andamento\",\n    \"Resolvido\"\n];\nfunction isValidTipo(v) {\n    return typeof v === \"string\" && TIPOS_SOLICITACAO.includes(v);\n}\nfunction isValidStatus(v) {\n    return typeof v === \"string\" && STATUS_LIST.includes(v);\n}\n// Strip everything but digits\nfunction onlyDigits(s) {\n    return (s ?? \"\").replace(/\\D+/g, \"\");\n}\n// Validates CPF (11 digits) or CNPJ (14 digits), basic length check\nfunction isValidCpfCnpj(raw) {\n    const d = onlyDigits(raw);\n    return d.length === 11 || d.length === 14;\n}\nfunction formatCpfCnpj(raw) {\n    const d = onlyDigits(raw);\n    if (d.length === 11) {\n        return d.replace(/(\\d{3})(\\d{3})(\\d{3})(\\d{2})/, \"$1.$2.$3-$4\");\n    }\n    if (d.length === 14) {\n        return d.replace(/(\\d{2})(\\d{3})(\\d{3})(\\d{4})(\\d{2})/, \"$1.$2.$3/$4-$5\");\n    }\n    return raw;\n}\nfunction isValidEmail(email) {\n    return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email ?? \"\");\n}\nfunction statusBadgeClasses(status) {\n    switch(status){\n        case \"Aberto\":\n            return \"bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300\";\n        case \"Em andamento\":\n            return \"bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300\";\n        case \"Resolvido\":\n            return \"bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300\";\n        default:\n            return \"bg-muted text-muted-foreground\";\n    }\n}\n/**\n * Cores de gráfico acessíveis para daltonismo (alto contraste em fundo dark).\n * Cada cor foi escolhida para manter distinção em protanopia, deuteranopia e tritanopia.\n *\n * Status:\n *   Aberto       = Laranja #E8853D\n *   Em andamento = Azul    #4A90D9\n *   Resolvido    = Teal    #2BB5A0\n */ function statusChartColor(status) {\n    switch(status){\n        case \"Aberto\":\n            return \"#E8853D\";\n        case \"Em andamento\":\n            return \"#4A90D9\";\n        case \"Resolvido\":\n            return \"#2BB5A0\";\n        default:\n            return \"#94a3b8\";\n    }\n}\n/**\n * Tipo:\n *   Dúvida     = Roxo    #9B6BDF\n *   Erro       = Vermelho #E05252\n *   Cadastro   = Ciano   #00BCD4\n *   Pagamentos = Amarelo  #F5C542\n *   Acesso     = Rosa    #E06AA0\n */ function tipoChartColor(tipo) {\n    switch(tipo){\n        case \"D\\xfavida\":\n            return \"#9B6BDF\";\n        case \"Erro\":\n            return \"#E05252\";\n        case \"Cadastro\":\n            return \"#00BCD4\";\n        case \"Pagamentos\":\n            return \"#F5C542\";\n        case \"Acesso\":\n            return \"#E06AA0\";\n        default:\n            return \"#94a3b8\";\n    }\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9saWIvdGlja2V0LXV0aWxzLnRzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7O0FBQU8sTUFBTUEsb0JBQW9CO0lBQy9CO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7Q0FDRCxDQUFVO0FBSUosTUFBTUMsY0FBYztJQUFDO0lBQVU7SUFBZ0I7Q0FBWSxDQUFVO0FBSXJFLFNBQVNDLFlBQVlDLENBQVU7SUFDcEMsT0FBTyxPQUFPQSxNQUFNLFlBQVksa0JBQXlDQyxRQUFRLENBQUNEO0FBQ3BGO0FBRU8sU0FBU0UsY0FBY0YsQ0FBVTtJQUN0QyxPQUFPLE9BQU9BLE1BQU0sWUFBWSxZQUFtQ0MsUUFBUSxDQUFDRDtBQUM5RTtBQUVBLDhCQUE4QjtBQUN2QixTQUFTRyxXQUFXQyxDQUFTO0lBQ2xDLE9BQU8sQ0FBQ0EsS0FBSyxFQUFDLEVBQUdDLE9BQU8sQ0FBQyxRQUFRO0FBQ25DO0FBRUEsb0VBQW9FO0FBQzdELFNBQVNDLGVBQWVDLEdBQVc7SUFDeEMsTUFBTUMsSUFBSUwsV0FBV0k7SUFDckIsT0FBT0MsRUFBRUMsTUFBTSxLQUFLLE1BQU1ELEVBQUVDLE1BQU0sS0FBSztBQUN6QztBQUVPLFNBQVNDLGNBQWNILEdBQVc7SUFDdkMsTUFBTUMsSUFBSUwsV0FBV0k7SUFDckIsSUFBSUMsRUFBRUMsTUFBTSxLQUFLLElBQUk7UUFDbkIsT0FBT0QsRUFBRUgsT0FBTyxDQUFDLGdDQUFnQztJQUNuRDtJQUNBLElBQUlHLEVBQUVDLE1BQU0sS0FBSyxJQUFJO1FBQ25CLE9BQU9ELEVBQUVILE9BQU8sQ0FDZCx1Q0FDQTtJQUVKO0lBQ0EsT0FBT0U7QUFDVDtBQUVPLFNBQVNJLGFBQWFDLEtBQWE7SUFDeEMsT0FBTyw2QkFBNkJDLElBQUksQ0FBQ0QsU0FBUztBQUNwRDtBQUVPLFNBQVNFLG1CQUFtQkMsTUFBYztJQUMvQyxPQUFRQTtRQUNOLEtBQUs7WUFDSCxPQUFPO1FBQ1QsS0FBSztZQUNILE9BQU87UUFDVCxLQUFLO1lBQ0gsT0FBTztRQUNUO1lBQ0UsT0FBTztJQUNYO0FBQ0Y7QUFFQTs7Ozs7Ozs7Q0FRQyxHQUNNLFNBQVNDLGlCQUFpQkQsTUFBYztJQUM3QyxPQUFRQTtRQUNOLEtBQUs7WUFDSCxPQUFPO1FBQ1QsS0FBSztZQUNILE9BQU87UUFDVCxLQUFLO1lBQ0gsT0FBTztRQUNUO1lBQ0UsT0FBTztJQUNYO0FBQ0Y7QUFFQTs7Ozs7OztDQU9DLEdBQ00sU0FBU0UsZUFBZUMsSUFBWTtJQUN6QyxPQUFRQTtRQUNOLEtBQUs7WUFDSCxPQUFPO1FBQ1QsS0FBSztZQUNILE9BQU87UUFDVCxLQUFLO1lBQ0gsT0FBTztRQUNULEtBQUs7WUFDSCxPQUFPO1FBQ1QsS0FBSztZQUNILE9BQU87UUFDVDtZQUNFLE9BQU87SUFDWDtBQUNGIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vYXBwLy4vbGliL3RpY2tldC11dGlscy50cz9hZmRlIl0sInNvdXJjZXNDb250ZW50IjpbImV4cG9ydCBjb25zdCBUSVBPU19TT0xJQ0lUQUNBTyA9IFtcbiAgJ0TDunZpZGEnLFxuICAnRXJybycsXG4gICdDYWRhc3RybycsXG4gICdQYWdhbWVudG9zJyxcbiAgJ0FjZXNzbycsXG5dIGFzIGNvbnN0O1xuXG5leHBvcnQgdHlwZSBUaXBvU29saWNpdGFjYW8gPSAodHlwZW9mIFRJUE9TX1NPTElDSVRBQ0FPKVtudW1iZXJdO1xuXG5leHBvcnQgY29uc3QgU1RBVFVTX0xJU1QgPSBbJ0FiZXJ0bycsICdFbSBhbmRhbWVudG8nLCAnUmVzb2x2aWRvJ10gYXMgY29uc3Q7XG5cbmV4cG9ydCB0eXBlIFRpY2tldFN0YXR1cyA9ICh0eXBlb2YgU1RBVFVTX0xJU1QpW251bWJlcl07XG5cbmV4cG9ydCBmdW5jdGlvbiBpc1ZhbGlkVGlwbyh2OiB1bmtub3duKTogdiBpcyBUaXBvU29saWNpdGFjYW8ge1xuICByZXR1cm4gdHlwZW9mIHYgPT09ICdzdHJpbmcnICYmIChUSVBPU19TT0xJQ0lUQUNBTyBhcyByZWFkb25seSBzdHJpbmdbXSkuaW5jbHVkZXModik7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc1ZhbGlkU3RhdHVzKHY6IHVua25vd24pOiB2IGlzIFRpY2tldFN0YXR1cyB7XG4gIHJldHVybiB0eXBlb2YgdiA9PT0gJ3N0cmluZycgJiYgKFNUQVRVU19MSVNUIGFzIHJlYWRvbmx5IHN0cmluZ1tdKS5pbmNsdWRlcyh2KTtcbn1cblxuLy8gU3RyaXAgZXZlcnl0aGluZyBidXQgZGlnaXRzXG5leHBvcnQgZnVuY3Rpb24gb25seURpZ2l0cyhzOiBzdHJpbmcpOiBzdHJpbmcge1xuICByZXR1cm4gKHMgPz8gJycpLnJlcGxhY2UoL1xcRCsvZywgJycpO1xufVxuXG4vLyBWYWxpZGF0ZXMgQ1BGICgxMSBkaWdpdHMpIG9yIENOUEogKDE0IGRpZ2l0cyksIGJhc2ljIGxlbmd0aCBjaGVja1xuZXhwb3J0IGZ1bmN0aW9uIGlzVmFsaWRDcGZDbnBqKHJhdzogc3RyaW5nKTogYm9vbGVhbiB7XG4gIGNvbnN0IGQgPSBvbmx5RGlnaXRzKHJhdyk7XG4gIHJldHVybiBkLmxlbmd0aCA9PT0gMTEgfHwgZC5sZW5ndGggPT09IDE0O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZm9ybWF0Q3BmQ25waihyYXc6IHN0cmluZyk6IHN0cmluZyB7XG4gIGNvbnN0IGQgPSBvbmx5RGlnaXRzKHJhdyk7XG4gIGlmIChkLmxlbmd0aCA9PT0gMTEpIHtcbiAgICByZXR1cm4gZC5yZXBsYWNlKC8oXFxkezN9KShcXGR7M30pKFxcZHszfSkoXFxkezJ9KS8sICckMS4kMi4kMy0kNCcpO1xuICB9XG4gIGlmIChkLmxlbmd0aCA9PT0gMTQpIHtcbiAgICByZXR1cm4gZC5yZXBsYWNlKFxuICAgICAgLyhcXGR7Mn0pKFxcZHszfSkoXFxkezN9KShcXGR7NH0pKFxcZHsyfSkvLFxuICAgICAgJyQxLiQyLiQzLyQ0LSQ1JyxcbiAgICApO1xuICB9XG4gIHJldHVybiByYXc7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc1ZhbGlkRW1haWwoZW1haWw6IHN0cmluZyk6IGJvb2xlYW4ge1xuICByZXR1cm4gL15bXlxcc0BdK0BbXlxcc0BdK1xcLlteXFxzQF0rJC8udGVzdChlbWFpbCA/PyAnJyk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzdGF0dXNCYWRnZUNsYXNzZXMoc3RhdHVzOiBzdHJpbmcpOiBzdHJpbmcge1xuICBzd2l0Y2ggKHN0YXR1cykge1xuICAgIGNhc2UgJ0FiZXJ0byc6XG4gICAgICByZXR1cm4gJ2JnLWFtYmVyLTEwMCB0ZXh0LWFtYmVyLTgwMCBkYXJrOmJnLWFtYmVyLTUwMC8xNSBkYXJrOnRleHQtYW1iZXItMzAwJztcbiAgICBjYXNlICdFbSBhbmRhbWVudG8nOlxuICAgICAgcmV0dXJuICdiZy1ibHVlLTEwMCB0ZXh0LWJsdWUtNzAwIGRhcms6YmctYmx1ZS01MDAvMTUgZGFyazp0ZXh0LWJsdWUtMzAwJztcbiAgICBjYXNlICdSZXNvbHZpZG8nOlxuICAgICAgcmV0dXJuICdiZy1lbWVyYWxkLTEwMCB0ZXh0LWVtZXJhbGQtNzAwIGRhcms6YmctZW1lcmFsZC01MDAvMTUgZGFyazp0ZXh0LWVtZXJhbGQtMzAwJztcbiAgICBkZWZhdWx0OlxuICAgICAgcmV0dXJuICdiZy1tdXRlZCB0ZXh0LW11dGVkLWZvcmVncm91bmQnO1xuICB9XG59XG5cbi8qKlxuICogQ29yZXMgZGUgZ3LDoWZpY28gYWNlc3PDrXZlaXMgcGFyYSBkYWx0b25pc21vIChhbHRvIGNvbnRyYXN0ZSBlbSBmdW5kbyBkYXJrKS5cbiAqIENhZGEgY29yIGZvaSBlc2NvbGhpZGEgcGFyYSBtYW50ZXIgZGlzdGluw6fDo28gZW0gcHJvdGFub3BpYSwgZGV1dGVyYW5vcGlhIGUgdHJpdGFub3BpYS5cbiAqXG4gKiBTdGF0dXM6XG4gKiAgIEFiZXJ0byAgICAgICA9IExhcmFuamEgI0U4ODUzRFxuICogICBFbSBhbmRhbWVudG8gPSBBenVsICAgICM0QTkwRDlcbiAqICAgUmVzb2x2aWRvICAgID0gVGVhbCAgICAjMkJCNUEwXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzdGF0dXNDaGFydENvbG9yKHN0YXR1czogc3RyaW5nKTogc3RyaW5nIHtcbiAgc3dpdGNoIChzdGF0dXMpIHtcbiAgICBjYXNlICdBYmVydG8nOlxuICAgICAgcmV0dXJuICcjRTg4NTNEJztcbiAgICBjYXNlICdFbSBhbmRhbWVudG8nOlxuICAgICAgcmV0dXJuICcjNEE5MEQ5JztcbiAgICBjYXNlICdSZXNvbHZpZG8nOlxuICAgICAgcmV0dXJuICcjMkJCNUEwJztcbiAgICBkZWZhdWx0OlxuICAgICAgcmV0dXJuICcjOTRhM2I4JztcbiAgfVxufVxuXG4vKipcbiAqIFRpcG86XG4gKiAgIETDunZpZGEgICAgID0gUm94byAgICAjOUI2QkRGXG4gKiAgIEVycm8gICAgICAgPSBWZXJtZWxobyAjRTA1MjUyXG4gKiAgIENhZGFzdHJvICAgPSBDaWFubyAgICMwMEJDRDRcbiAqICAgUGFnYW1lbnRvcyA9IEFtYXJlbG8gICNGNUM1NDJcbiAqICAgQWNlc3NvICAgICA9IFJvc2EgICAgI0UwNkFBMFxuICovXG5leHBvcnQgZnVuY3Rpb24gdGlwb0NoYXJ0Q29sb3IodGlwbzogc3RyaW5nKTogc3RyaW5nIHtcbiAgc3dpdGNoICh0aXBvKSB7XG4gICAgY2FzZSAnRMO6dmlkYSc6XG4gICAgICByZXR1cm4gJyM5QjZCREYnO1xuICAgIGNhc2UgJ0Vycm8nOlxuICAgICAgcmV0dXJuICcjRTA1MjUyJztcbiAgICBjYXNlICdDYWRhc3Rybyc6XG4gICAgICByZXR1cm4gJyMwMEJDRDQnO1xuICAgIGNhc2UgJ1BhZ2FtZW50b3MnOlxuICAgICAgcmV0dXJuICcjRjVDNTQyJztcbiAgICBjYXNlICdBY2Vzc28nOlxuICAgICAgcmV0dXJuICcjRTA2QUEwJztcbiAgICBkZWZhdWx0OlxuICAgICAgcmV0dXJuICcjOTRhM2I4JztcbiAgfVxufVxuIl0sIm5hbWVzIjpbIlRJUE9TX1NPTElDSVRBQ0FPIiwiU1RBVFVTX0xJU1QiLCJpc1ZhbGlkVGlwbyIsInYiLCJpbmNsdWRlcyIsImlzVmFsaWRTdGF0dXMiLCJvbmx5RGlnaXRzIiwicyIsInJlcGxhY2UiLCJpc1ZhbGlkQ3BmQ25waiIsInJhdyIsImQiLCJsZW5ndGgiLCJmb3JtYXRDcGZDbnBqIiwiaXNWYWxpZEVtYWlsIiwiZW1haWwiLCJ0ZXN0Iiwic3RhdHVzQmFkZ2VDbGFzc2VzIiwic3RhdHVzIiwic3RhdHVzQ2hhcnRDb2xvciIsInRpcG9DaGFydENvbG9yIiwidGlwbyJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(rsc)/./lib/ticket-utils.ts\n");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../../../../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, ["vendor-chunks/next","vendor-chunks/next-auth","vendor-chunks/@babel","vendor-chunks/jose","vendor-chunks/openid-client","vendor-chunks/bcryptjs","vendor-chunks/oauth","vendor-chunks/object-hash","vendor-chunks/preact","vendor-chunks/uuid","vendor-chunks/@next-auth","vendor-chunks/yallist","vendor-chunks/preact-render-to-string","vendor-chunks/lru-cache","vendor-chunks/oidc-token-hash","vendor-chunks/@panva"], () => (__webpack_exec__("(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Fadmin%2Ftickets%2Froute&page=%2Fapi%2Fadmin%2Ftickets%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fadmin%2Ftickets%2Froute.ts&appDir=C%3A%5CUsers%5CUser%5CDownloads%5Chelp_desk_system%5Cnextjs_space%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5CUser%5CDownloads%5Chelp_desk_system%5Cnextjs_space&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!")));
module.exports = __webpack_exports__;

})();