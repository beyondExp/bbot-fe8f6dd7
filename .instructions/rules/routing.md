# Next.js App Router

## File Structure

Next.js uses file-based routing. Each `page.tsx` file becomes a route.

```
src/app/
├── page.tsx              → /
├── about/
│   └── page.tsx          → /about
├── contact/
│   └── page.tsx          → /contact
├── products/
│   └── page.tsx          → /products
├── products/[id]/
│   └── page.tsx          → /products/123
├── blog/
│   ├── page.tsx          → /blog
│   └── [slug]/
│       └── page.tsx      → /blog/my-post
└── layout.tsx            → Shared layout (DON'T MODIFY!)
```

## Creating a New Page

### Correct Way ✅
Create a folder with `page.tsx` inside:

```
src/app/about/page.tsx     → /about
src/app/services/page.tsx  → /services
```

### Wrong Way ❌
Don't create files directly in `src/app/`:

```
src/app/about.tsx          → Won't work!
src/app/services.tsx       → Won't work!
```

## Page Template

```tsx
// src/app/about/page.tsx

export default function AboutPage() {
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-4xl font-bold mb-4">About Us</h1>
      <p className="text-lg text-muted-foreground">
        Your content here...
      </p>
    </main>
  );
}
```

## Dynamic Routes

For pages with parameters (like product IDs):

```tsx
// src/app/products/[id]/page.tsx

export default function ProductPage({ 
  params 
}: { 
  params: { id: string } 
}) {
  return (
    <main className="p-8">
      <h1>Product {params.id}</h1>
    </main>
  );
}
```

## Linking Between Pages

Use Next.js Link component:

```tsx
import Link from "next/link";

<nav className="space-x-4">
  <Link href="/" className="hover:underline">Home</Link>
  <Link href="/about" className="hover:underline">About</Link>
  <Link href="/contact" className="hover:underline">Contact</Link>
</nav>
```

## Metadata (SEO)

Add page metadata for SEO:

```tsx
// src/app/about/page.tsx

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | My Company",
  description: "Learn about our company and mission.",
};

export default function AboutPage() {
  return (
    <main>
      {/* page content */}
    </main>
  );
}
```

## Common Mistakes

| Mistake | Fix |
|---------|-----|
| `src/app/about.tsx` | Use `src/app/about/page.tsx` |
| Editing `layout.tsx` for navigation | Put nav in `page.tsx` |
| Using `<a>` tags | Use `<Link href="...">` |
| Forgetting `export default` | Every page needs it |

