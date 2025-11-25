# Animated Text Section Implementation

This document explains the implementation of the animated text feature for the "Drug Discovery Science" section.

## Feature Description

The goal was to replace the static list of bullet points in the "Drug Discovery Science" section with a dynamic display where individual sentences from the bullet points appear and disappear sequentially.

## Modules Installed

No new modules were installed. The implementation uses the existing `gsap` (GreenSock Animation Platform) library, which was already a dependency in the project.

## Code Implementation

### 1. `src/components/DisciplineSection.tsx`

- A new optional prop `enableAnimatedText` (boolean) was added to the `DisciplineSectionProps` interface and the component function.
- Inside the `useEffect` hook, a check for `enableAnimatedText` was added.
- If `enableAnimatedText` is `true`:
    - The title and subtitle are animated in as before, but using a different class `animate-header` to distinguish from the items in non-animated mode.
    - A new `div` with `ref={textContainerRef}` is rendered instead of the bullet point grid.
    - Inside this `div`, the `text` from each `bulletPoint` is rendered as a `<p>` element, absolutely positioned to overlap.
    - A GSAP timeline (`tl`) is created to animate the opacity and display of these text elements in a loop:
        - Each sentence fades in (opacity 0 to 1 over 1 second).
        - Holds for 3 seconds.
        - Fades out (opacity 1 to 0 over 1 second).
        - `display` is set to `block` before fade-in and `none` after fade-out to ensure proper layout and performance.
        - The animation is tied to `ScrollTrigger` to play/pause when the section is in/out of view.
- If `enableAnimatedText` is `false` (or not provided), the original bullet point grid with icons is rendered, and the original `animate-item` animation is applied.

```tsx
// ... imports ...

interface BulletPoint {
  icon: LucideIcon;
  text: string;
}

interface DisciplineSectionProps {
  // ... other props ...
  enableAnimatedText?: boolean;
}

export function DisciplineSection({
  // ... other props ...
  enableAnimatedText = false,
}: DisciplineSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // ... (standard animation or header animation logic) ...

    if (enableAnimatedText && textContainerRef.current) {
      const textElements = textContainerRef.current.children;
      const tl = gsap.timeline({
        repeat: -1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
          end: 'bottom 20%',
          toggleActions: 'play pause resume pause',
        },
      });

      gsap.set(textElements, { opacity: 0, display: 'none' });

      Array.from(textElements).forEach((el) => {
        tl.to(el, { display: 'block', duration: 0 })
          .to(el, { opacity: 1, duration: 1, ease: 'power2.out' })
          .to(el, { opacity: 0, duration: 1, ease: 'power2.in', delay: 3 })
          .to(el, { display: 'none', duration: 0 });
      });
    }
  }, [enableAnimatedText]);

  return (
    // ... section structure ...
      <div ref={contentRef} /* ... */>
        <div className={`${accentClass} mb-8 ${enableAnimatedText ? 'animate-header' : 'animate-item'}`}>
          {/* ... title and subtitle ... */}
        </div>

        {enableAnimatedText ? (
          <div className="relative h-40 mb-12 flex items-center justify-center">
             <div ref={textContainerRef} className="w-full text-center">
              {bulletPoints.map((point, index) => (
                <p
                  key={index}
                  className="text-2xl md:text-4xl font-light text-foreground leading-relaxed absolute top-0 left-0 w-full"
                >
                  {point.text}
                </p>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* ... original bullet point rendering ... */}
          </div>
        )}

        <div className={enableAnimatedText ? 'animate-header' : 'animate-item'}>
          {/* ... CTA button ... */}
        </div>
      </div>
    </section>
  );
}
```

### 2. `src/App.tsx`

- The `DisciplineSection` component for "Drug Discovery Science" was modified to include the `enableAnimatedText={true}` prop.

```tsx
// ... imports ...

function App() {
  return (
    // ... other sections ...
        <DisciplineSection
          id="drug-discovery"
          title="Drug Discovery Science"
          enableAnimatedText={true}
          subtitle="I was originally trained as a drug discovery scientist..."
          bulletPoints={[
            // ... bullet points data ...
          ]}
          // ... other props ...
        />
    // ... rest of App ...
  );
}

export default App;
```
