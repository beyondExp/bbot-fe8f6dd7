# Troubleshooting Common Errors

## Error: Module not found

### "Can't resolve '@/components/ui'"
```
Module not found: Can't resolve '@/components/ui'
```

**Cause:** Wrong import syntax - importing from folder instead of file.

**Fix:**
```tsx
// ❌ WRONG
import { Button } from "@/components/ui";

// ✅ CORRECT
import { Button } from "@/components/ui/button";
```

---

### "Can't resolve '@/components/ui/navbar'"
```
Module not found: Can't resolve '@/components/ui/navbar'
```

**Cause:** Trying to import a component that doesn't exist.

**Fix:** Build it yourself using HTML + Tailwind.
See `.instructions/patterns/header-footer.md`

---

## Error: "use client" Missing

```
Error: useState only works in Client Components. 
Add the "use client" directive at the top of the file.
```

**Cause:** Using React hooks without marking the component as a client component.

**Fix:** Add `"use client";` as the FIRST line of the file:
```tsx
"use client";  // ← Add this line!

import { useState } from "react";
// ... rest of code
```

---

## White Page / No Styling

### Cause 1: layout.tsx was modified
The `layout.tsx` file was overwritten without the CSS import.

**Fix:** Ensure `src/app/layout.tsx` contains:
```tsx
import './globals.css';  // ← This line is REQUIRED!
```

### Cause 2: Tailwind classes not working
Classes like `bg-primary` or `text-muted-foreground` don't apply.

**Fix:** Check that `globals.css` is imported in layout.tsx.

---

## Error: Page Not Found (404)

### Cause: Wrong file structure
```
src/app/about.tsx     ← WRONG
src/app/about/page.tsx ← CORRECT
```

**Fix:** Create folder with `page.tsx` inside:
```
src/app/
└── about/
    └── page.tsx    ← Route: /about
```

---

## Error: Component Not Found

```
Error: Element type is invalid
```

**Cause:** Forgot to export the component.

**Fix:** Make sure every page has `export default`:
```tsx
// ❌ WRONG
function AboutPage() { ... }

// ✅ CORRECT  
export default function AboutPage() { ... }
```

---

## TypeScript Errors

### Missing Types
```
Property 'x' does not exist on type...
```

**Fix for event handlers:**
```tsx
const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
};

const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  setValue(e.target.value);
};
```

**Fix for params:**
```tsx
export default function Page({ params }: { params: { id: string } }) {
  return <div>ID: {params.id}</div>;
}
```

---

## Build Errors

### "Failed to compile"

1. **Run `check_for_errors()`** to see what's wrong
2. Common causes:
   - Wrong imports
   - Missing "use client"
   - Syntax errors

---

## Component Not Rendering

### Dialog/Sheet not opening

**Cause:** Missing state and triggers.

**Fix:**
```tsx
"use client";
import { useState } from "react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export default function Example() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open</Button>
      </DialogTrigger>
      <DialogContent>
        <p>Content here</p>
      </DialogContent>
    </Dialog>
  );
}
```

---

## Quick Fixes Checklist

| Problem | Quick Fix |
|---------|-----------|
| No CSS/styling | Check `globals.css` import in layout.tsx |
| Module not found | Fix import path (individual files) |
| useState error | Add `"use client"` at top |
| 404 page | Use `folder/page.tsx` structure |
| Component doesn't show | Add `export default` |
| TypeScript errors | Add proper types |

---

## Still Stuck?

1. Run `check_for_errors()` for detailed error messages
2. Read the error message carefully - it usually tells you what's wrong
3. Check the relevant `.instructions/` file for the correct pattern

