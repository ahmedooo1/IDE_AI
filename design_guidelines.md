# Design Guidelines: AI-Powered Text IDE with Gemini Integration

## Design Approach: Hybrid System (Notion-Inspired Productivity + Material Design)

**Rationale:** This is a utility-focused productivity tool requiring clarity, efficiency, and visual feedback. Drawing inspiration from Notion's clean editor interface combined with Material Design's systematic approach to UI components and interactions.

**Core References:**
- **Notion**: Clean WYSIWYG editor, minimal distraction writing environment
- **VS Code/Cursor**: AI assistant panel integration patterns
- **Google Docs**: Familiar text editing conventions

## Color Palette

### Light Mode
- **Background Primary**: 0 0% 100% (pure white)
- **Background Secondary**: 0 0% 98% (subtle gray for panels)
- **Editor Background**: 0 0% 100% (pristine white)
- **AI Panel Background**: 240 5% 96% (slight blue-tinted gray)
- **Primary Brand**: 220 90% 56% (vibrant blue for AI features)
- **Text Primary**: 0 0% 13% (near black)
- **Text Secondary**: 0 0% 45% (medium gray)
- **Border**: 0 0% 90% (light dividers)
- **Success**: 142 71% 45% (green for AI confirmations)

### Dark Mode
- **Background Primary**: 222 47% 11% (deep navy)
- **Background Secondary**: 217 33% 17% (lighter navy for panels)
- **Editor Background**: 222 47% 11% (matches primary)
- **AI Panel Background**: 217 33% 14% (distinct panel color)
- **Primary Brand**: 217 91% 60% (bright blue)
- **Text Primary**: 0 0% 98% (almost white)
- **Text Secondary**: 0 0% 65% (light gray)
- **Border**: 217 20% 25% (subtle dividers)
- **Success**: 142 70% 50% (brighter green for visibility)

## Typography

**Font Families:**
- **Editor Font**: 'Inter', system-ui, sans-serif (clean, readable)
- **Code/Monospace**: 'JetBrains Mono', 'Fira Code', monospace
- **UI Elements**: 'Inter', sans-serif

**Hierarchy:**
- **H1 Editor**: text-4xl font-bold (36px)
- **H2 Editor**: text-3xl font-semibold (30px)
- **H3 Editor**: text-2xl font-semibold (24px)
- **Body Text**: text-base (16px) leading-relaxed
- **UI Labels**: text-sm font-medium (14px)
- **AI Prompt Input**: text-base (16px)
- **Toolbar Icons**: text-xl (20px)

## Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, 8, 12, 16 for consistent rhythm
- Tight spacing: p-2, gap-2 (toolbar items)
- Standard spacing: p-4, gap-4 (panel sections)
- Generous spacing: p-8, gap-8 (main editor padding)

**Main Layout Structure:**
- **Editor Area**: max-w-4xl mx-auto (centered, optimal reading width ~800px)
- **AI Panel**: Fixed width 380px on right side, or full-width modal on mobile
- **Toolbar**: Sticky top-0 with backdrop-blur-md
- **Container Padding**: px-4 md:px-8 (responsive)

## Component Library

### WYSIWYG Editor Toolbar
- Floating toolbar on text selection (Notion-style) with: Bold, Italic, Underline, Link, Heading levels
- Fixed top toolbar with: Format dropdown, alignment, lists, indent/outdent
- Subtle shadow: shadow-sm with border-b
- Icons from Heroicons (outline style)

### AI Assistant Panel
**Panel Layout:**
- Slide-in from right (desktop) or bottom sheet (mobile)
- Header with "AI Assistant" title and close button
- Prompt textarea with placeholder: "Demandez à l'IA de modifier votre texte..."
- Quick action chips: "Résumer", "Améliorer", "Traduire", "Continuer"
- Submit button with loading state (spinner + "Génération...")
- Response area with typing animation effect

**Visual Treatment:**
- Border-l-4 border-primary to distinguish from main content
- Subtle background differentiation (AI Panel Background color)
- Rounded-lg corners for response cards

### Editor Content Area
- Generous line-height: leading-relaxed (1.625)
- Paragraph spacing: space-y-4
- Max width: max-w-prose for optimal readability
- Focus state: outline-none with subtle shadow on active editing

### Buttons & Controls
- **Primary (AI Actions)**: bg-primary text-white with hover:brightness-110
- **Secondary (Editor)**: bg-transparent border hover:bg-secondary
- **Icon Buttons**: p-2 rounded-md hover:bg-secondary/50
- **Loading States**: Animated pulse on AI processing

## Interactions & Feedback

### AI Integration Patterns
1. **Selection-based Commands**: Highlight text → AI panel suggests relevant actions
2. **Inline Suggestions**: Show AI-generated text in lighter opacity, accept with Tab or click
3. **Streaming Response**: Character-by-character typing effect for AI output
4. **Replace/Insert Toggle**: Radio buttons to choose AI text placement

### Editor Interactions
- **Smooth Scroll**: scroll-smooth on all containers
- **Auto-save Indicator**: Top-right corner "Enregistré" with subtle fade animation
- **Undo/Redo**: Keyboard shortcuts visible in tooltip (Ctrl+Z, Ctrl+Y)

### Micro-animations (Minimal)
- Panel slide-in: transition-transform duration-300
- AI response fade: opacity animation duration-200
- Button hover: transition-colors duration-150
- NO distracting scroll animations or excessive motion

## Accessibility & Dark Mode
- Maintain WCAG AA contrast ratios (4.5:1 for text)
- All form inputs styled consistently in both modes
- Focus visible indicators on all interactive elements
- Keyboard navigation: Tab through toolbar → editor → AI panel
- Screen reader labels for icon-only buttons

## Mobile Responsive Strategy
- **Toolbar**: Collapsible hamburger menu on mobile
- **AI Panel**: Full-screen bottom sheet instead of sidebar
- **Editor**: Full-width with px-4 padding
- **Touch Targets**: Minimum 44x44px for all buttons
- **Sticky Elements**: Reduce on mobile to maximize content space

## Images
**No hero images** - This is a utility application focused on functionality. Visual elements are limited to:
- AI status icons (robot/sparkle icon for AI features)
- Format icons in toolbar (from Heroicons)
- Loading spinners for AI processing states
- Optional: Subtle gradient backdrop for AI panel header (primary color at 10% opacity)