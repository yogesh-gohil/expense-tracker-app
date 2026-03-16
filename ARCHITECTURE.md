# Application Architecture

This project follows **feature-based modular architecture**.

The goal is scalability, maintainability, and AI-friendly development.

---

# Root Structure

src

* app
* features
* components
* services
* hooks
* utils
* constants
* types

---

# App Layer

src/app

Contains application-level configuration.

Example:

navigation
providers

navigation

* RootNavigator.tsx
* AuthNavigator.tsx
* AppNavigator.tsx

This layer controls routing.

---

# Feature Layer

The feature layer contains all business modules.

Example:

features

* auth
* expenses
* categories
* dashboard

Each feature must be isolated.

---

# Feature Structure

Each feature must follow this structure:

features/<feature>

screens
components
hooks
services
store
types

Example:

features/expenses

screens

* ExpenseListScreen.tsx
* AddExpenseScreen.tsx

components

* ExpenseItem.tsx
* ExpenseForm.tsx

hooks

* useExpenses.ts

services

* expenseService.ts

store

* expenseStore.ts

types.ts

---

# Component Layer

Global reusable components live here:

components/ui

Examples:

Button
Input
Card
Modal

These components must not contain business logic.

---

# Services Layer

Global services live in:

src/services

Example:

api.ts

This file creates the Axios instance.

Feature services should call this API instance.

---

# Hooks Layer

Global reusable hooks.

Example:

useDebounce
useNetwork

Feature-specific hooks stay inside their feature.

---

# Utilities

Utility functions:

utils

Examples:

currency formatting
date formatting

These must remain pure functions.

---

# Constants

Application constants.

Examples:

colors
configuration
default settings

---

# Types

Global TypeScript types.

Feature types should stay within feature folders.

---

# Data Flow

Data should flow in this order:

Screen
↓
Hook
↓
Service
↓
API

Example:

ExpenseListScreen
→ useExpenses
→ expenseService
→ api.ts

---

# Design Principles

1. Separation of concerns
2. Feature isolation
3. Reusable components
4. Predictable data flow
5. Strong typing
6. Minimal business logic in UI
