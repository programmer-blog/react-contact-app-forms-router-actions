# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type aware lint rules:

- Configure the top-level `parserOptions` property like this:

```js
export default {
  // other rules...
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    project: ['./tsconfig.json', './tsconfig.node.json'],
    tsconfigRootDir: __dirname,
  },
}
```

- Replace `plugin:@typescript-eslint/recommended` to `plugin:@typescript-eslint/recommended-type-checked` or `plugin:@typescript-eslint/strict-type-checked`
- Optionally add `plugin:@typescript-eslint/stylistic-type-checked`
- Install [eslint-plugin-react](https://github.com/jsx-eslint/eslint-plugin-react) and add `plugin:react/recommended` & `plugin:react/jsx-runtime` to the `extends` list
```md
# 🧭 React Router (v6.4+) Data APIs in This Project

This project uses **React Router v6.4+** “data router” features to handle **data fetching (loaders)** and **data mutations (actions)** at the route level.

---

## ✅ What is a Loader?

A **loader** is an async function attached to a route that runs **before the route renders**.

Use loaders for:
- Fetching page data (GET-like behavior)
- Preparing data needed for a route component

Example (contacts list):
- Route: `/contacts`
- Loader: `contactsLoader`
- Component reads data using `useLoaderData()`

Loaders can:
- Return data (usually an object)
- Throw errors or `Response` objects (e.g., 404) to trigger `errorElement`

---

## ✅ What is an Action?

An **action** is an async function attached to a route that runs when a form is submitted to that route.

Use actions for:
- Creating data
- Updating data
- Deleting data
- Login / signup / form submissions

Actions receive:
- `request` (contains method and form data)
- `params` (route params like `:contactId`)

Actions can:
- Return data
- Return `redirect(...)`
- Throw errors / responses

---

## ✅ `useLoaderData()` (Reading Loader Results)

Route components use `useLoaderData()` to access the data returned by their loader.

In TypeScript, loaders are async, so their return types are wrapped in a Promise.
`Awaited<ReturnType<typeof loader>>` is used to type the resolved data shape.

---

## ✅ Submitting Forms (Important)

To trigger a React Router `action`, forms must be submitted using React Router’s `<Form>` component:

- ✅ `<Form method="POST">` → React Router intercepts the submit and calls the action
- ❌ `<form method="POST">` → browser sends a real HTTP POST to the dev server (often causes 404)

This was the cause of the delete 404 issue:
- The delete button originally used a plain `<form>`, so Vite returned 404.
- Switching to React Router `<Form>` made the action run correctly.

---

## ✅ Relative vs Absolute `action` URLs

Inside the `/contacts` route, form actions can be written as:

- Relative: `${contactId}/destroy`
- Absolute: `/contacts/${contactId}/destroy`

Relative actions are simpler and avoid hardcoding base paths.

---

## ✅ `index` Routes

An `index` route is the default child route that renders when the parent path matches exactly.

Example:
- Parent route: `/`
- Index route renders `HomePage` at `/`

---

## ✅ Route-Level Error Handling (`errorElement`)

Routes can define `errorElement` to show a fallback UI when:
- a loader throws an error
- a loader throws a `Response` (like 404)
- an action throws an error

In this project:
- `ContactNotFound` is used when `contactDetailLoader` throws `Response("Not Found", { status: 404 })`

---

## ✅ Typical Flow in This Project

### Contacts list page (`/contacts`)
1. Navigate to `/contacts`
2. Router runs `contactsLoader`
3. Component renders and reads data via `useLoaderData()`
4. Submitting the “Add Contact” form triggers `createContactAction`

### Contact detail page (`/contacts/:contactId`)
1. Navigate to detail route
2. Router runs `contactDetailLoader`
3. If contact missing → throws 404 → `errorElement` renders
4. Delete form submits to `/contacts/:contactId/destroy` and triggers destroy action
5. Action redirects back to `/contacts`

---

## ✅ Summary

- **Loaders** = fetch data for a route before rendering
- **Actions** = handle form submissions (create/update/delete) for a route
- **`<Form>`** is required to trigger actions (plain `<form>` bypasses the router)
- **`useLoaderData()`** reads loader results in components
- **`errorElement`** provides route-level error UI
- **`index`** defines a default child route
```
