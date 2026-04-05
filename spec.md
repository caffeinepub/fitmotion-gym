# FitMotion Gym

## Current State
New project. No existing application files beyond scaffolding.

## Requested Changes (Diff)

### Add
- Full gym website with animated exercise demonstrations
- Hero section with bold CTA and background image
- Animated exercise cards for major workout categories (Strength, Cardio, HIIT, Flexibility, Mobility, Yoga, Core, Balance) using CSS/SVG animations or Lottie-style figure animations
- Workout categories section with animated icons
- Membership plans section (3 tiers)
- Trainer profiles section
- Visit/location section
- Footer with newsletter signup and social links
- Sticky dark navigation bar with mobile hamburger menu
- Smooth scroll between sections
- Entrance animations (fade-in, slide-up) as sections enter viewport

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan
1. Backend: store membership inquiry leads (name, email, plan) and newsletter subscriptions
2. Frontend:
   a. Navigation: sticky dark header, nav links, JOIN NOW CTA, hamburger for mobile
   b. Hero: full-bleed background, animated headline with fade-in, CTA button
   c. Animated Exercises section: 8+ exercise cards each with a CSS-animated stick figure or SVG animation demonstrating the movement (push-up, squat, lunge, deadlift, burpee, jumping jack, plank, bicep curl, etc.)
   d. Workout Categories: 4 cards with animated icons (Strength, Cardio, Flexibility, Mobility)
   e. Membership Plans: 3-tier pricing cards (Base, Pro, Elite) with highlighted popular card and signup form
   f. Trainers section: 3 trainer profile cards
   g. Visit/Location section: address, hours, map CTA
   h. Footer: newsletter email capture, links, social icons
   i. Smooth scroll + scroll-triggered entrance animations using IntersectionObserver
   j. All exercise animations are pure CSS/SVG (no external libs needed)
