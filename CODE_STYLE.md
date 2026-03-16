# Code Style Guide

This document defines coding standards for the project.

All generated code must follow these conventions.

---

# Language

Use TypeScript for all files.

File extensions:

.ts
.tsx

---

# Components

Components must be functional.

Example:

export default function ComponentName() {}

Do not use class components.

---

# Component Structure

Order inside a component:

1 imports
2 types
3 hooks
4 component logic
5 return JSX

Example:

import statements

type Props

component function

return JSX

---

# File Naming

Components:

PascalCase

Example:

ExpenseItem.tsx

Hooks:

camelCase with "use"

Example:

useExpenses.ts

Stores:

camelCase ending with Store

Example:

expenseStore.ts

---

# Folder Naming

Use lowercase.

Example:

features
components
services

---

# Import Order

1 external libraries
2 internal modules
3 types
4 styles

Example:

react
react-native
zustand

local imports

---

# Zustand Store Pattern

Stores must use this pattern:

create()

Example:

const useExpenseStore = create()

State must be typed.

---

# Error Handling

Always use try/catch for async operations.

Example:

try {
const data = await serviceCall()
} catch (error) {
console.error(error)
}

---

# Async Code

Prefer async/await over promises.

Avoid nested promise chains.

---

# Props

Always type props.

Example:

type Props = {
title: string
}

---

# Styling

Use NativeWind utility classes.

Example:

<View className="p-4 bg-white rounded-lg">

Avoid inline style objects.

---

# Comments

Add comments only when needed.

Avoid obvious comments.

Bad example:

// render button

Good example:

// format currency for display

---

# Formatting

Indentation: 2 spaces

Max line length: 100 characters

---

# AI Code Generation Notes

AI must:

* keep functions small
* avoid duplicate code
* reuse components
* maintain folder structure
* follow naming conventions

If unsure, follow existing patterns in the repository.
