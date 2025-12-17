# Available Components

All these components are PRE-INSTALLED and ready to use.

## Import Pattern
```tsx
import { ComponentName } from "@/components/ui/component-name";
```

## Complete List

### Core UI
| Component | Import | Usage |
|-----------|--------|-------|
| Button | `@/components/ui/button` | `<Button>Click</Button>` |
| Card | `@/components/ui/card` | `<Card>...</Card>` |
| Input | `@/components/ui/input` | `<Input placeholder="..." />` |
| Label | `@/components/ui/label` | `<Label>Text</Label>` |
| Textarea | `@/components/ui/textarea` | `<Textarea />` |
| Separator | `@/components/ui/separator` | `<Separator />` |

### Layout & Navigation
| Component | Import | Usage |
|-----------|--------|-------|
| Accordion | `@/components/ui/accordion` | `<Accordion>...</Accordion>` |
| Tabs | `@/components/ui/tabs` | `<Tabs>...</Tabs>` |
| Navigation Menu | `@/components/ui/navigation-menu` | `<NavigationMenu>...</NavigationMenu>` |
| Sheet | `@/components/ui/sheet` | `<Sheet>...</Sheet>` (mobile menu) |
| Scroll Area | `@/components/ui/scroll-area` | `<ScrollArea>...</ScrollArea>` |

### Feedback & Overlays
| Component | Import | Usage |
|-----------|--------|-------|
| Alert | `@/components/ui/alert` | `<Alert>...</Alert>` |
| Dialog | `@/components/ui/dialog` | `<Dialog>...</Dialog>` |
| Dropdown Menu | `@/components/ui/dropdown-menu` | `<DropdownMenu>...</DropdownMenu>` |
| Popover | `@/components/ui/popover` | `<Popover>...</Popover>` |
| Tooltip | `@/components/ui/tooltip` | `<Tooltip>...</Tooltip>` |
| Sonner/Toast | `@/components/ui/sonner` | For notifications |

### Data Display
| Component | Import | Usage |
|-----------|--------|-------|
| Avatar | `@/components/ui/avatar` | `<Avatar>...</Avatar>` |
| Badge | `@/components/ui/badge` | `<Badge>New</Badge>` |
| Skeleton | `@/components/ui/skeleton` | `<Skeleton />` (loading) |
| Table | `@/components/ui/table` | `<Table>...</Table>` |
| Progress | `@/components/ui/progress` | `<Progress value={50} />` |

### Form Controls
| Component | Import | Usage |
|-----------|--------|-------|
| Checkbox | `@/components/ui/checkbox` | `<Checkbox />` |
| Radio Group | `@/components/ui/radio-group` | `<RadioGroup>...</RadioGroup>` |
| Select | `@/components/ui/select` | `<Select>...</Select>` |
| Slider | `@/components/ui/slider` | `<Slider />` |
| Switch | `@/components/ui/switch` | `<Switch />` |
| Form | `@/components/ui/form` | Form validation wrapper |

### Advanced
| Component | Import | Usage |
|-----------|--------|-------|
| Calendar | `@/components/ui/calendar` | `<Calendar />` |
| Carousel | `@/components/ui/carousel` | `<Carousel>...</Carousel>` |
| Collapsible | `@/components/ui/collapsible` | `<Collapsible>...</Collapsible>` |
| Command | `@/components/ui/command` | `<Command>...</Command>` (search) |

## Icons (lucide-react)

```tsx
import { 
  Menu, X, ChevronDown, ChevronRight, ChevronUp, ChevronLeft,
  Search, User, Settings, Home, Mail, Phone,
  ArrowRight, ArrowLeft, Plus, Minus, Check,
  Heart, Star, Bell, Calendar, Clock,
  Eye, EyeOff, Lock, Unlock, Key,
  Image, File, Folder, Download, Upload,
  Edit, Trash, Copy, Share, Link,
  Sun, Moon, Globe, Map, MapPin
} from "lucide-react";

<Menu className="h-4 w-4" />
```

## Components That DO NOT Exist

❌ These are NOT real components - don't try to import them:
- `Navbar`
- `Header`
- `Footer`
- `Hero`
- `Sidebar` (the complex shadcn sidebar requires additional setup)
- `Layout`
- `Container`

Build these using `<div>`, `<nav>`, `<header>`, `<footer>` with Tailwind CSS.
See `.instructions/patterns/header-footer.md` for examples.

