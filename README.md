# React Todo App

A beginner-friendly **todo list** built with **React** (JSX, functional components only), **Vite**, and simple CSS. No Redux, no TypeScript.

## Author & portfolio

This project is maintained by **Farman Ali** (Software Engineer & full-stack developer).  
**Portfolio:** [farmanaly.vercel.app](https://farmanaly.vercel.app/) — projects, blog, and contact.

## Features

| Feature | Description |
|--------|-------------|
| **CRUD** | Add, edit, delete todos |
| **Complete** | Toggle done / not done |
| **Filters** | All, Completed, Pending |
| **Persistence** | Saves to `localStorage` so todos survive refresh |
| **Empty states** | Helpful messages when there are no todos or no filter matches |

## Tech stack

- [React 19](https://react.dev/) — `useState`, `useEffect`
- [Vite](https://vite.dev/) — fast dev server and build
- ESLint — `npm run lint`

## Getting started

**Requirements:** [Node.js](https://nodejs.org/) 18 or newer.

```bash
npm install
npm run dev
```

Then open the URL printed in the terminal (often `http://localhost:5173`).

### Other commands

```bash
npm run build    # production build → dist/
npm run preview  # preview production build locally
npm run lint     # eslint
```

## Project structure

```text
src/
├── components/
│   ├── TodoForm.jsx       # Add new todos
│   ├── TodoItem.jsx       # One row: edit, delete, complete
│   ├── TodoList.jsx       # List + empty state
│   └── FilterButtons.jsx  # Filter controls
├── App.jsx                # Shared state + localStorage sync
├── App.css
└── main.jsx               # App entry (createRoot)
```

State for the todo list and active filter lives in `App.jsx`. Components receive `setTodos` / `setFilter` and define handlers next to the UI that uses them.

## License

MIT
