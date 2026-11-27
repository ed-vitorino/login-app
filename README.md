# login-app

A small React app I'm building to learn React fundamentals: state, props,
conditional rendering, and component layout. It starts as a login screen
and will grow into a personal dashboard.

## What works right now

- Login screen with username + password inputs
- On submit, `App` stores the username in state and swaps the view
- Shows "Logged in as <username>" (placeholder for the dashboard)

## What's coming next

- `Dashboard` component: empty sidebar + topbar
- "Welcome <user>" in the top-right, Logout button in the top-left
- Sidebar entries will appear as new features are added

## Stack

- [React](https://react.dev/) — UI
- [Vite](https://vitejs.dev/) — dev server + build tool

## Run it locally

```bash
npm install
npm run dev
