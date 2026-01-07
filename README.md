# React Component Library (Storybook)

This project is a small React component library built with **React, TypeScript,
Vite, and Storybook**.

The library includes reusable UI components with multiple states, fully
demonstrated in Storybook.

This project was implemented as part of a frontend engineer assessment,
demonstrating:

- Functional components with hooks
- TypeScript with strong typing
- Storybook documentation
- CSS transitions and animations
- Dynamic props and UI state handling

---

## Components Overview

### Input Component

A universal input component that combines multiple features in a single
component:

- Text, number, and password types
- Password visibility toggle
- Clearable input
- Fully controlled via props

#### Screenshots

Password input:  
![Input Password](screenshots/input-password.png)

Password with visibility toggle:  
![Input Password Visibility](screenshots/input-password-visibility.png)

Password with clearable option:  
![Input Password Clearable](screenshots/input-password-with-clearable.png)

---

### Sidebar Menu Component

A sliding sidebar menu that supports nested submenus and can be toggled open or
closed.

Features:

- Slides in from the right
- Nested submenus (1-level and 2-level)
- Closes when background is clicked
- Controlled via props and state

#### Screenshots

Sidebar opened:  
![Sidebar Open](screenshots/sidebar-open.png)

Sidebar with nested submenus:  
![Sidebar Open Submenus](screenshots/sidebar-open-submenus.png)

---

### Toast Component

A notification component that appears in the bottom-right corner.

Features:

- Success, error, and info variants
- Auto-dismiss after configurable duration
- Slide/fade transition animation
- Manual close button option

#### Screenshots

Success toast notification:  
![Toast Success](screenshots/toast-success.png)

Error toast notification:  
![Toast Error](screenshots/toast-error.png)

---

## Storybook

All components and their states are documented and showcased using
**Storybook**.

### Run Storybook locally

```bash
npm install
npm run storybook
```
