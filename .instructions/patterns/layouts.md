# Page Layout Patterns

Common page layouts using Tailwind CSS.

## Hero Section

```tsx
import { Button } from "@/components/ui/button";

<section className="py-20 md:py-32">
  <div className="container mx-auto px-4 text-center">
    <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
      Build Something Amazing
    </h1>
    <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
      The modern platform for creating beautiful, responsive websites
      with the tools you already know and love.
    </p>
    <div className="flex gap-4 justify-center">
      <Button size="lg">Get Started</Button>
      <Button size="lg" variant="outline">Learn More</Button>
    </div>
  </div>
</section>
```

## Hero with Image

```tsx
import { Button } from "@/components/ui/button";
import Image from "next/image";

<section className="py-20">
  <div className="container mx-auto px-4">
    <div className="grid md:grid-cols-2 gap-12 items-center">
      <div>
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Your Headline Here
        </h1>
        <p className="text-lg text-muted-foreground mb-8">
          Description of your product or service that convinces
          visitors to take action.
        </p>
        <div className="flex gap-4">
          <Button size="lg">Primary CTA</Button>
          <Button size="lg" variant="outline">Secondary</Button>
        </div>
      </div>
      <div className="relative aspect-square bg-muted rounded-lg">
        {/* Replace with actual image */}
        <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
          Image Placeholder
        </div>
      </div>
    </div>
  </div>
</section>
```

## Feature Grid (3 columns)

```tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

<section className="py-20 bg-muted/50">
  <div className="container mx-auto px-4">
    <h2 className="text-3xl font-bold text-center mb-12">Features</h2>
    <div className="grid md:grid-cols-3 gap-8">
      {[
        { title: "Feature One", description: "Description of first feature" },
        { title: "Feature Two", description: "Description of second feature" },
        { title: "Feature Three", description: "Description of third feature" },
      ].map((feature, i) => (
        <Card key={i}>
          <CardHeader>
            <CardTitle>{feature.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{feature.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  </div>
</section>
```

## Two-Column Content

```tsx
<section className="py-20">
  <div className="container mx-auto px-4">
    <div className="grid md:grid-cols-2 gap-12">
      <div>
        <h2 className="text-3xl font-bold mb-4">Section Title</h2>
        <p className="text-muted-foreground mb-4">
          First paragraph of content explaining your product or service.
        </p>
        <p className="text-muted-foreground">
          Second paragraph with more details.
        </p>
      </div>
      <div className="bg-muted rounded-lg aspect-video" />
    </div>
  </div>
</section>
```

## Pricing Cards

```tsx
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "$9",
    description: "For individuals",
    features: ["5 projects", "Basic support", "1GB storage"],
  },
  {
    name: "Pro",
    price: "$29",
    description: "For teams",
    features: ["Unlimited projects", "Priority support", "10GB storage", "Analytics"],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "$99",
    description: "For organizations",
    features: ["Everything in Pro", "Custom integrations", "Dedicated support", "SLA"],
  },
];

<section className="py-20">
  <div className="container mx-auto px-4">
    <h2 className="text-3xl font-bold text-center mb-12">Pricing</h2>
    <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
      {plans.map((plan, i) => (
        <Card key={i} className={plan.popular ? "border-primary" : ""}>
          <CardHeader>
            <CardTitle>{plan.name}</CardTitle>
            <CardDescription>{plan.description}</CardDescription>
            <div className="text-3xl font-bold">{plan.price}<span className="text-sm font-normal">/mo</span></div>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {plan.features.map((feature, j) => (
                <li key={j} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  <span className="text-sm">{feature}</span>
                </li>
              ))}
            </ul>
          </CardContent>
          <CardFooter>
            <Button className="w-full" variant={plan.popular ? "default" : "outline"}>
              Get Started
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  </div>
</section>
```

## Testimonials

```tsx
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

<section className="py-20 bg-muted/50">
  <div className="container mx-auto px-4">
    <h2 className="text-3xl font-bold text-center mb-12">What People Say</h2>
    <div className="grid md:grid-cols-3 gap-8">
      {[
        { name: "Alex Johnson", role: "CEO", quote: "Amazing product!" },
        { name: "Sarah Smith", role: "Designer", quote: "Changed our workflow." },
        { name: "Mike Brown", role: "Developer", quote: "Highly recommend." },
      ].map((testimonial, i) => (
        <Card key={i}>
          <CardContent className="pt-6">
            <p className="text-muted-foreground mb-4">"{testimonial.quote}"</p>
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarFallback>{testimonial.name[0]}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  </div>
</section>
```

## CTA Section

```tsx
import { Button } from "@/components/ui/button";

<section className="py-20 bg-primary text-primary-foreground">
  <div className="container mx-auto px-4 text-center">
    <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
    <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
      Join thousands of satisfied customers and take your business to the next level.
    </p>
    <Button size="lg" variant="secondary">Start Free Trial</Button>
  </div>
</section>
```

## Key Tailwind Patterns

- `container mx-auto px-4` - Centered container
- `py-20` - Vertical section padding
- `grid md:grid-cols-3 gap-8` - Responsive grid
- `text-center` - Centered text
- `max-w-2xl mx-auto` - Limit width and center
- `bg-muted/50` - Subtle background
- `text-muted-foreground` - Secondary text color

