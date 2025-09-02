# Frontend Assignment


## Setup Instruction
```bash
# 1) Clone the Repository
git clone <your-repo-url>

# 2) Install deps
npm install

# 3) Run dev server
npm run dev

# 4) Login
# email: animesh@example.com  password: Animesh123
```

## Design Decisions
- **Session-only auth persistence** to meet “not plain localStorage” requirement.
- **LocalStorage for settings** (non-sensitive), as the spec asks to persist across refresh.
- **Simple toasts** implemented without extra libs.
- **Client-side pagination** (JSONPlaceholder returns 10 users). Replace with server paging easily.
- **Strict minimal user shape** persisted to session to avoid sensitive data leaks.

## Tech
- **Vite** 
- **Redux Toolkit** 
- **Tailwind CSS**
```

