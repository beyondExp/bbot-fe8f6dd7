# Client Components ("use client")

## When to Use "use client"

Add `"use client";` at the TOP of a file when using:

1. **React Hooks**
   - `useState`
   - `useEffect`
   - `useRef`
   - `useContext`
   - Any custom hook

2. **Event Handlers**
   - `onClick`
   - `onChange`
   - `onSubmit`
   - Any `on*` event

3. **Browser APIs**
   - `window`
   - `document`
   - `localStorage`
   - `navigator`

## Example: Static Page (No Directive Needed)

```tsx
// src/app/about/page.tsx
// No "use client" needed - this is a server component

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <main className="p-8">
      <h1 className="text-4xl font-bold">About Us</h1>
      <Card>
        <CardHeader>
          <CardTitle>Our Mission</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Static content here...</p>
        </CardContent>
      </Card>
    </main>
  );
}
```

## Example: Interactive Page (Needs "use client")

```tsx
// src/app/contact/page.tsx
"use client";  // ← ADD THIS AT THE VERY TOP!

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ContactPage() {
  const [name, setName] = useState("");  // ← useState needs "use client"

  const handleSubmit = () => {  // ← Event handler needs "use client"
    alert(`Hello ${name}!`);
  };

  return (
    <main className="p-8">
      <h1 className="text-4xl font-bold">Contact</h1>
      <Input 
        value={name}
        onChange={(e) => setName(e.target.value)}  // ← onChange needs "use client"
        placeholder="Your name"
      />
      <Button onClick={handleSubmit}>Submit</Button>  // ← onClick needs "use client"
    </main>
  );
}
```

## Common Patterns

### Counter
```tsx
"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>Count: {count}</p>
      <Button onClick={() => setCount(count + 1)}>+1</Button>
    </div>
  );
}
```

### Toggle
```tsx
"use client";
import { useState } from "react";
import { Switch } from "@/components/ui/switch";

export default function ToggleExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <div>
      <Switch checked={enabled} onCheckedChange={setEnabled} />
      <p>{enabled ? "On" : "Off"}</p>
    </div>
  );
}
```

### Form with State
```tsx
"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submitted:", formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="name">Name</Label>
        <Input 
          id="name"
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
        />
      </div>
      <Button type="submit">Send</Button>
    </form>
  );
}
```

## Error: Missing "use client"

If you see this error:
```
Error: useState can only be used in Client Components.
Add the "use client" directive at the top of the file.
```

**Fix:** Add `"use client";` as the FIRST line of the file.

## Rule of Thumb

- Static content → Server Component (no directive)
- Interactive content → Client Component (`"use client"`)
- When in doubt, add `"use client"`

