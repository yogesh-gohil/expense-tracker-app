# AI Development Rules

These rules MUST be followed when generating code for this project.

## Tech Stack

* React Native (Expo)
* TypeScript
* Zustand for state management
* React Navigation for routing
* React Hook Form for forms
* Zod for validation
* Axios for API calls
* NativeWind for styling (Tailwind CSS)

AI must never introduce alternative libraries unless explicitly asked.

---

# Architecture Rules

The project follows **feature-based architecture**.

Example:

src

* app
* features
* components
* services
* hooks
* utils
* constants
* types

Each feature must contain its own:

* screens
* components
* hooks
* services
* store
* types

Example:

features/expenses

* screens
* components
* hooks
* services
* store
* types

---

# State Management Rules

Use Zustand for global state.

Global state examples:

* authentication
* expense list
* user preferences
* app settings

Rules:

* Stores must be inside `features/<feature>/store`
* Store name must end with `Store`
* Use TypeScript types for state

Example:

useExpenseStore

Do NOT use:

* Redux
* Context API (unless explicitly required)

---

# Screen Rules

Screens must be **thin**.

Screens should:

* render UI
* call hooks

Screens must NOT:

* contain business logic
* contain API calls
* contain complex state

Example pattern:

Screen
→ Hook
→ Service
→ API

---

# Service Layer Rules

All API calls must go inside `services`.

Never call Axios directly inside screens.

Example:

features/expenses/services/expenseService.ts

Services should:

* call API
* return data
* contain no UI logic

---

# Hooks Rules

Hooks manage **business logic**.

Example responsibilities:

* fetching data
* combining store state
* transforming data

Hooks must be inside:

features/<feature>/hooks

Hook names must start with:

useSomething

Example:

useExpenses

---

# Components Rules

Components must be reusable.

Two types:

Global components

components/ui

Example:

Button
Input
Card
Modal

Feature components

features/<feature>/components

Example:

ExpenseItem
ExpenseForm

---

# Styling Rules

Styling must use NativeWind.

Use Tailwind utility classes.

Example:

<View className="p-4 bg-white rounded-xl">

Avoid inline style objects unless necessary.

---

# Types Rules

All types must be defined.

Feature-specific types:

features/<feature>/types.ts

Global types:

src/types

---

# Naming Conventions

Components → PascalCase
Hooks → useSomething
Stores → somethingStore
Files → kebab-case or camelCase

Examples:

ExpenseItem.tsx
useExpenses.ts
expenseStore.ts

---

# AI Code Generation Rules

When generating code:

1. Always follow project folder structure
2. Always use TypeScript
3. Separate logic from UI
4. Use hooks for business logic
5. Use services for API
6. Use Zustand for shared state
7. Write reusable components
8. Never place API calls in screens
9. Never place business logic in UI components

If unsure, follow existing project patterns.
