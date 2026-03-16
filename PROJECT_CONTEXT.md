# Project Context

This document describes the product, goals, and core features of the application so AI development tools can generate correct code and architecture.

---

# Application Overview

The application is a **mobile expense tracker** that helps users manage their daily expenses, monitor spending, and analyze financial habits.

The application is built using:

* React Native (Expo)
* TypeScript
* Zustand for state management
* React Navigation for routing
* React Hook Form for forms
* Zod for validation
* Axios for API communication
* NativeWind for styling

The backend API is expected to be provided by a Laravel backend.

---

# Primary Goal

The goal of the application is to allow users to:

* Track daily expenses
* Categorize spending
* View monthly summaries
* Analyze spending patterns
* Manage budgets

The app should remain simple, fast, and easy to use.

---

# Target Users

The target users are individuals who want a simple way to track their daily spending and maintain financial discipline.

Typical user actions include:

* adding expenses
* viewing expense history
* filtering expenses by category
* viewing monthly analytics

---

# Core Features (MVP)

The following features must be implemented.

## Authentication

Users must be able to:

* register
* login
* logout

Authentication state must be managed using Zustand.

Auth screens:

LoginScreen
RegisterScreen

---

# Expense Management

Users must be able to:

Add expense
Edit expense
Delete expense
View expense list

Each expense contains:

id
title
amount
category
date
description (optional)

---

# Expense Categories

Users can assign expenses to categories.

Example categories:

Food
Transport
Shopping
Entertainment
Bills
Health

Categories should be stored and managed inside the expenses feature.

---

# Expense List

The expense list screen should:

* show all expenses
* display amount and category
* allow deleting an expense
* allow navigating to expense detail

---

# Add Expense

Users should be able to create a new expense using a form.

Fields:

Title
Amount
Category
Date
description (optional)

Forms must use React Hook Form and Zod validation.

---

# Dashboard

The dashboard provides a summary of user spending.

Dashboard information:

Total spending this month
Total expenses count
Category breakdown

Dashboard components:

Expense summary card
Recent expenses list
Spending chart

---

# Charts and Analytics

Charts should visualize spending patterns.

Examples:

Monthly spending chart
Category distribution chart

Charts should be implemented using a React Native chart library.

---

# Budget Feature (Future)

Future versions may include:

Monthly budget limit
Budget alerts when spending exceeds limit

This feature should be easy to integrate into the architecture later.

---

# Offline Capability (Optional)

The application may support offline mode using local storage.

Expenses should be temporarily saved locally if API is unavailable.

---

# Navigation Structure

Navigation structure should follow this pattern.

RootNavigator

Authentication Flow
LoginScreen
RegisterScreen

Main App Flow

DashboardScreen
ExpenseListScreen
AddExpenseScreen
ExpenseDetailScreen

---

# Data Flow Pattern

Data flow must follow this order:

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

# Expense Data Model

Example expense object:

{
id: string
title: string
amount: number
category: string
date: string
description?: string
}

---

# UI Principles

The user interface should follow these principles.

Simple
Clean
Minimal
Mobile-first

The UI should prioritize readability and quick data entry.

---

# Design System

The application should use a simple design system with reusable UI components.

Reusable components:

Button
Input
Card
Modal
FormField

These components must live inside:

components/ui

---

# Error Handling

All API calls must include error handling.

Errors should be logged and displayed to the user in a friendly format.

---

# Performance Goals

The application should:

* load quickly
* avoid unnecessary re-renders
* keep bundle size small
* minimize global state

Zustand should be used selectively to prevent unnecessary state updates.

---

# Future Features

The architecture should allow adding these features easily:

Recurring expenses
Expense reminders
Multi-currency support
Export reports (PDF / CSV)
Cloud sync

---

# Development Expectations for AI

AI tools must:

Follow architecture defined in ARCHITECTURE.md
Follow coding rules in AI_RULES.md
Follow coding style defined in CODE_STYLE.md

Generated code must:

Use TypeScript
Use Zustand for shared state
Use hooks for business logic
Use services for API calls
Keep screens minimal
Create reusable components

If unsure, AI should follow the patterns already present in the project.
