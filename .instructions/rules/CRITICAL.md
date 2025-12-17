# 🚫 CRITICAL RULES - READ THIS FIRST!

These rules MUST be followed or the app will break.

## Rule 1: NEVER Modify layout.tsx

**Location:** `src/app/layout.tsx`

This file contains:
```tsx
import './globals.css';  // ← LOADS ALL TAILWIND CSS!
```

If you overwrite this file without the CSS import:
- ❌ ALL styling disappears
- ❌ Page appears as unstyled white text
- ❌ Tailwind classes stop working

### What to do instead:
- Put headers/footers/nav IN `page.tsx` files
- See `.instructions/patterns/header-footer.md` for examples

### If you MUST edit layout.tsx:
ALWAYS keep this line at the top:
```tsx
import './globals.css';
```

---

## Rule 2: Correct Import Syntax

```tsx
// ✅ CORRECT
import { Button } from "@/components/ui/button";

// ❌ WRONG - Will crash!
import { Button } from "@/components/ui";
```

See `.instructions/rules/imports.md` for complete guide.

---

## Rule 3: No Installing Packages

Everything is pre-installed. These commands will BREAK the setup:
- ❌ `npm install`
- ❌ `npx shadcn add`
- ❌ `npx shadcn@latest init`

---

## Rule 4: Components That Don't Exist

These are NOT real shadcn components:
- ❌ `Navbar`
- ❌ `Header`
- ❌ `Footer`
- ❌ `Hero`
- ❌ `Sidebar` (the shadcn sidebar is a complex component, not a simple div)

Build these yourself using `<div>`, `<nav>`, `<header>`, `<footer>` + Tailwind.

See `.instructions/patterns/header-footer.md` for how to build them.

---

## Rule 5: Always Check for Errors

After writing files, ALWAYS run:
```
check_for_errors()
```

This catches problems BEFORE the user sees a white screen.

---

## Quick Reference

| Do This | Not This |
|---------|----------|
| `import { Button } from "@/components/ui/button"` | `import { Button } from "@/components/ui"` |
| Edit `page.tsx` files | Edit `layout.tsx` |
| Use `<header>` + Tailwind | Import `Header` component |
| `check_for_errors()` after writing | Skip to `present_results()` |
| Keep `globals.css` import | Delete CSS imports |

