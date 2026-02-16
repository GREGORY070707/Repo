# Animated Shader Hero Component - Integration Guide

## ✅ Installation Complete!

The animated shader hero component has been successfully integrated into your project.

## 📁 Files Created

1. **`components/ui/animated-shader-hero.tsx`** - The main hero component with WebGL shader background
2. **`components/AnimatedHeroDemo.tsx`** - Demo component showing usage examples

## 🎯 Component Features

- **WebGL Shader Background**: Beautiful animated gradient background using WebGL2
- **Interactive**: Responds to mouse/touch movements
- **Fully Responsive**: Works on all screen sizes
- **Customizable**: Props for trust badge, headline, subtitle, and CTA buttons
- **TypeScript**: Fully typed with TypeScript
- **Tailwind CSS**: Styled with Tailwind utility classes

## 🚀 How to Use

### Basic Usage

```tsx
import Hero from './components/ui/animated-shader-hero';

function MyPage() {
  return (
    <Hero
      trustBadge={{
        text: "Trusted by 10,000+ teams",
        icons: ["✨", "🚀"]
      }}
      headline={{
        line1: "Build The Agency",
        line2: "You Wish You Had"
      }}
      subtitle="Transform your creative agency into a sovereign asset with our proven systems and frameworks."
      buttons={{
        primary: {
          text: "Get Started",
          onClick: () => console.log('Primary clicked')
        },
        secondary: {
          text: "Learn More",
          onClick: () => console.log('Secondary clicked')
        }
      }}
    />
  );
}
```

### Props Interface

```typescript
interface HeroProps {
  trustBadge?: {
    text: string;
    icons?: string[];  // Array of emoji or text icons
  };
  headline: {
    line1: string;  // First line of headline
    line2: string;  // Second line of headline
  };
  subtitle: string;  // Subtitle text below headline
  buttons?: {
    primary?: {
      text: string;
      onClick?: () => void;
    };
    secondary?: {
      text: string;
      onClick?: () => void;
    };
  };
  className?: string;  // Additional CSS classes
}
```

## 🎨 Customization Options

### 1. Change Colors

The component uses Tailwind's orange/yellow gradient theme. To customize:

```tsx
// In animated-shader-hero.tsx, modify these classes:
// Trust badge background
bg-orange-500/10  // Change to your color

// Headline gradients
from-orange-300 via-yellow-400 to-amber-300  // First line
from-yellow-300 via-orange-400 to-red-400    // Second line

// Button gradients
from-orange-500 to-yellow-500  // Primary button
```

### 2. Adjust Animations

```tsx
// Animation delays (in the component)
animation-delay-200  // 0.2s
animation-delay-400  // 0.4s
animation-delay-600  // 0.6s
animation-delay-800  // 0.8s
```

### 3. Modify Shader Background

The WebGL shader creates the animated background. To customize the shader effect, modify the `defaultShaderSource` constant at the bottom of `animated-shader-hero.tsx`.

## 📱 Responsive Behavior

The component is fully responsive:
- **Mobile**: Single column layout, smaller text
- **Tablet**: Medium text sizes
- **Desktop**: Full-size text and layout

Text sizes automatically adjust:
- `text-5xl md:text-7xl lg:text-8xl` for headlines
- `text-lg md:text-xl lg:text-2xl` for subtitle

## 🔧 Integration with Your Current Site

### Option 1: Replace Current Hero

Replace your current `Hero.tsx` component:

```tsx
// In App.tsx
import Hero from './components/ui/animated-shader-hero';

// Replace the old <Hero /> with:
<Hero
  trustBadge={{
    text: "Q1 BATCH: 3 SLOTS LEFT",
    icons: ["✨"]
  }}
  headline={{
    line1: "Build The Agency",
    line2: "You Wish You Had"
  }}
  subtitle="We rewire creators to become Sovereign Asset Owners. The grind is a choice. We choose systems."
  buttons={{
    primary: {
      text: "Initiate Protocol",
      onClick: () => window.location.href = '#join'
    },
    secondary: {
      text: "View Success Stories",
      onClick: () => window.location.href = '#testimonials'
    }
  }}
/>
```

### Option 2: Use as Alternative Hero

Keep both heroes and use the animated one for specific pages:

```tsx
// Create a new page or route
import AnimatedHero from './components/ui/animated-shader-hero';
import OriginalHero from './components/Hero';

function LandingPage() {
  return (
    <>
      <AnimatedHero {...props} />
      {/* Rest of your content */}
    </>
  );
}
```

## ⚡ Performance Notes

- **WebGL2 Required**: The component uses WebGL2 for shader rendering
- **GPU Accelerated**: Animations run on the GPU for smooth performance
- **Responsive Canvas**: Automatically adjusts to screen size and device pixel ratio
- **Cleanup**: Properly cleans up WebGL resources on unmount

## 🎭 Demo Component

A demo component is available at `components/AnimatedHeroDemo.tsx` showing:
- Full implementation example
- Usage documentation
- Code snippets

To view the demo, import and use it in your App:

```tsx
import AnimatedHeroDemo from './components/AnimatedHeroDemo';

// Use in your app
<AnimatedHeroDemo />
```

## 🐛 Troubleshooting

### Issue: Shader not rendering
- **Solution**: Ensure browser supports WebGL2 (all modern browsers do)
- Check browser console for WebGL errors

### Issue: Canvas not responsive
- **Solution**: The component handles resize automatically, but ensure parent container doesn't have fixed dimensions

### Issue: Animations not smooth
- **Solution**: Check if hardware acceleration is enabled in browser settings

## 🎨 Styling Tips

1. **Match Your Brand**: Update gradient colors to match your brand palette
2. **Font Consistency**: The component uses your existing Inter font
3. **Button Styles**: Customize button classes to match your design system
4. **Trust Badge**: Use your brand colors for the trust badge

## 📚 Additional Resources

- Original component: https://21st.dev/community/components/ravikatiyar/animated-shader-hero/default
- WebGL2 Documentation: https://developer.mozilla.org/en-US/docs/Web/API/WebGL2RenderingContext
- Tailwind CSS: https://tailwindcss.com/docs

## ✨ Next Steps

1. Test the demo component: `<AnimatedHeroDemo />`
2. Customize colors and text to match your brand
3. Integrate into your main App.tsx
4. Test on different devices and browsers
5. Optimize shader if needed for performance

---

**Component Status**: ✅ Ready to use
**Dependencies**: ✅ All included (React, TypeScript, Tailwind)
**Browser Support**: ✅ All modern browsers with WebGL2
