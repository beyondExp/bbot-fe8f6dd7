# Building Headers, Footers, and Navigation

There are NO pre-built Header, Footer, or Navbar components.
Build them yourself using HTML elements + Tailwind CSS + shadcn Button.

## Simple Header

```tsx
import Link from "next/link";
import { Button } from "@/components/ui/button";

// Put this in your page.tsx
<header className="border-b">
  <div className="container mx-auto px-4 py-4 flex justify-between items-center">
    <Link href="/" className="text-xl font-bold">
      Company Name
    </Link>
    <nav className="hidden md:flex gap-6">
      <Link href="/" className="hover:text-primary">Home</Link>
      <Link href="/about" className="hover:text-primary">About</Link>
      <Link href="/services" className="hover:text-primary">Services</Link>
      <Link href="/contact" className="hover:text-primary">Contact</Link>
    </nav>
    <Button>Get Started</Button>
  </div>
</header>
```

## Header with Logo and CTA

```tsx
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";

<header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b">
  <div className="container mx-auto px-4 py-3 flex justify-between items-center">
    {/* Logo */}
    <Link href="/" className="flex items-center gap-2">
      <div className="h-8 w-8 bg-primary rounded-lg" />
      <span className="text-xl font-bold">Brand</span>
    </Link>
    
    {/* Desktop Nav */}
    <nav className="hidden md:flex items-center gap-8">
      <Link href="/features" className="text-muted-foreground hover:text-foreground transition">
        Features
      </Link>
      <Link href="/pricing" className="text-muted-foreground hover:text-foreground transition">
        Pricing
      </Link>
      <Link href="/about" className="text-muted-foreground hover:text-foreground transition">
        About
      </Link>
    </nav>
    
    {/* CTA Buttons */}
    <div className="hidden md:flex items-center gap-4">
      <Button variant="ghost">Sign In</Button>
      <Button>Get Started</Button>
    </div>
    
    {/* Mobile Menu Button */}
    <Button variant="ghost" size="icon" className="md:hidden">
      <Menu className="h-5 w-5" />
    </Button>
  </div>
</header>
```

## Simple Footer

```tsx
import Link from "next/link";

<footer className="border-t bg-muted/50">
  <div className="container mx-auto px-4 py-8">
    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
      <p className="text-sm text-muted-foreground">
        © 2024 Company Name. All rights reserved.
      </p>
      <nav className="flex gap-6 text-sm text-muted-foreground">
        <Link href="/privacy" className="hover:text-foreground">Privacy</Link>
        <Link href="/terms" className="hover:text-foreground">Terms</Link>
        <Link href="/contact" className="hover:text-foreground">Contact</Link>
      </nav>
    </div>
  </div>
</footer>
```

## Multi-Column Footer

```tsx
import Link from "next/link";

<footer className="border-t">
  <div className="container mx-auto px-4 py-12">
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
      {/* Brand Column */}
      <div className="col-span-2 md:col-span-1">
        <h3 className="font-bold text-lg mb-4">Company</h3>
        <p className="text-sm text-muted-foreground">
          Building the future of technology.
        </p>
      </div>
      
      {/* Product Links */}
      <div>
        <h4 className="font-semibold mb-4">Product</h4>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li><Link href="/features" className="hover:text-foreground">Features</Link></li>
          <li><Link href="/pricing" className="hover:text-foreground">Pricing</Link></li>
          <li><Link href="/docs" className="hover:text-foreground">Documentation</Link></li>
        </ul>
      </div>
      
      {/* Company Links */}
      <div>
        <h4 className="font-semibold mb-4">Company</h4>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li><Link href="/about" className="hover:text-foreground">About</Link></li>
          <li><Link href="/blog" className="hover:text-foreground">Blog</Link></li>
          <li><Link href="/careers" className="hover:text-foreground">Careers</Link></li>
        </ul>
      </div>
      
      {/* Legal Links */}
      <div>
        <h4 className="font-semibold mb-4">Legal</h4>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li><Link href="/privacy" className="hover:text-foreground">Privacy</Link></li>
          <li><Link href="/terms" className="hover:text-foreground">Terms</Link></li>
        </ul>
      </div>
    </div>
    
    {/* Copyright */}
    <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
      © 2024 Company Name. All rights reserved.
    </div>
  </div>
</footer>
```

## Complete Page with Header & Footer

```tsx
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-xl font-bold">Brand</Link>
          <nav className="flex gap-6">
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <Button>Sign Up</Button>
        </div>
      </header>
      
      {/* Main Content - grows to fill space */}
      <main className="flex-1 container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold">Welcome</h1>
        <p>Your content here...</p>
      </main>
      
      {/* Footer */}
      <footer className="border-t bg-muted/50">
        <div className="container mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
          © 2024 Brand. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
```

## Key Tailwind Classes for Navigation

- `container mx-auto px-4` - Centered container with padding
- `flex justify-between items-center` - Space between header items
- `hidden md:flex` - Hide on mobile, show on desktop
- `gap-4` or `gap-6` - Spacing between nav items
- `hover:text-primary` - Hover color change
- `border-b` - Bottom border for header
- `sticky top-0 z-50` - Sticky header
- `bg-background/95 backdrop-blur` - Translucent background

