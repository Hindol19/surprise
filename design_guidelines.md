# Birthday Website Design Guidelines

## Design Approach
**Playful Celebration Experience** - Drawing inspiration from modern celebration websites and party invitation designs, this single-page experience prioritizes joy, interactivity, and humor. Think Paperless Post meets modern web animations - festive but refined, fun but not childish.

## Typography
- **Headlines**: Playful display font (Google Fonts: "Fredoka" or "Pacifico") for birthday greeting - bold, extra-large (text-6xl to text-8xl)
- **Body Text**: Clean sans-serif (Inter or DM Sans) for readability - medium weight (text-lg to text-xl)
- **Accent Text**: Italic styling for jokes and funny messages
- **Hierarchy**: Large, celebratory headlines → medium message text → smaller interactive prompts

## Layout System
**Spacing primitives**: Tailwind units of 4, 8, 12, and 16
- Section padding: py-16 to py-24
- Component spacing: gap-8 between elements
- Button/card padding: px-8 py-4
- Generous breathing room between interactive elements

## Component Library

### Core Sections (Full Page Flow):

1. **Hero Celebration**
   - Full viewport height (min-h-screen)
   - Centered content with large "Happy Birthday [Founder Name]!" headline
   - Confetti animation overlay (triggers on load)
   - Floating balloon SVGs scattered around edges
   - Primary CTA button: "Let's Celebrate!" (triggers cake section scroll)

2. **Interactive Birthday Cake**
   - Centered large cake illustration (SVG or image)
   - Candles that light up on hover/click with flame animations
   - Counter showing how many candles lit
   - Fun message when all candles are lit
   - Confetti burst when cake interaction completes

3. **Birthday Messages Carousel**
   - 4-6 rotating funny birthday jokes/messages in cards
   - Cards with rounded corners (rounded-2xl), generous padding (p-8)
   - Auto-rotate every 4 seconds OR manual navigation arrows
   - Smooth fade transitions between messages
   - Example messages: "Age is just a number... a really high number in your case!" etc.

4. **Party Stats**
   - 3-column grid on desktop (grid-cols-1 md:grid-cols-3)
   - Fun metrics: "Years of Awesomeness", "Birthday Wishes Received", "Cake Slices Deserved"
   - Large numbers with small labels
   - Animated count-up effect on scroll into view

5. **Music Toggle Section**
   - Floating button (fixed bottom-right)
   - Simple play/pause icon toggle
   - Subtle pulse animation when music playing
   - Small tooltip "Birthday Tunes"

### Interactive Elements:
- **Confetti System**: Canvas-based particles, triggered by button clicks and milestone interactions
- **Hover Effects**: Scale transforms (hover:scale-105) on interactive cards and buttons
- **Balloon Floats**: Subtle float animations on decorative balloon elements
- **Sparkle Effects**: Small sparkle SVGs appearing on key interactions

## Images

**Hero Background**: Use a subtle party-themed pattern or solid gradient background - NOT a photo. Keep it clean to let confetti and balloons stand out.

**Cake Image**: Large, illustrated birthday cake (cartoon style, cheerful colors). Should be prominent and eye-catching. Source from illustration libraries like unDraw or create custom SVG.

**Balloon Graphics**: SVG balloons in various sizes scattered decoratively around page edges. Not photos - illustrated style.

**No large hero photo** - this design relies on illustrations, animations, and typography for visual impact.

## Layout Structure

**Single-page, vertically scrolling:**
- Hero: 100vh centered celebration
- Cake section: 70vh interactive play area  
- Messages: Contained height with carousel (max-h-96)
- Stats: Natural height based on content (py-16)
- Footer: Compact sign-off message with small heart icon

**Responsive behavior:**
- Mobile: Stack all elements single column, reduce animation intensity
- Desktop: Wider spacing, more elaborate animations, multi-column stats

## Animation Guidelines
Use animations purposefully for celebration mood:
- Confetti: On load + button triggers (library: canvas-confetti)
- Candle flames: CSS keyframe flicker
- Balloon float: Gentle vertical motion (3-5 second loop)
- Message transitions: Fade in/out (300ms duration)
- Keep animations joyful but not overwhelming

**No color specifications** - focus remains on joyful interaction, generous spacing, playful typography, and delightful micro-interactions that make the founder smile.