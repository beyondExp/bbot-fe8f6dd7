# Next.js + shadcn/ui Template

Welcome to the pre-configured Next.js template with shadcn/ui and Tailwind CSS.

## Quick Start

1. **Read the rules first:**
   - `read_workspace_file('.instructions/rules/CRITICAL.md')` - Must read!
   - `read_workspace_file('.instructions/rules/imports.md')` - shadcn imports
   - `read_workspace_file('.instructions/rules/routing.md')` - App Router

2. **Write your code:**
   ```
   write_workspace_file('src/app/page.tsx', '...your code...')
   ```

3. **Check for errors:**
   ```
   check_for_errors()
   ```

4. **Present to user:**
   ```
   present_results(message='Done!')
   ```

## Folder Structure

```
.instructions/
├── README.md              ← You are here
├── rules/
│   ├── CRITICAL.md        ← MUST READ - breaks everything if ignored
│   ├── imports.md         ← How to import shadcn components
│   ├── routing.md         ← Next.js App Router structure
│   └── client-components.md ← When to use "use client"
├── components/
│   ├── available.md       ← List of pre-installed components
│   └── examples.md        ← Code examples for each component
├── patterns/
│   ├── header-footer.md   ← How to build navigation
│   ├── forms.md           ← Form patterns
│   └── layouts.md         ← Page layout patterns
└── troubleshooting/
    └── common-errors.md   ← Solutions for common issues
```

## What's Pre-installed

- Next.js 15 with App Router
- React 19
- TypeScript
- Tailwind CSS 4
- 30+ shadcn/ui components
- lucide-react icons

**DO NOT run npm install or npx shadcn - everything is ready!**
