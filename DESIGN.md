# Design System: AI Customs Clearance Renewal

**Project ID:** TBD

## 1. Visual Theme & Atmosphere

The design aims for a **Premium Modern Professional** aesthetic, utilizing **Glassmorphism** to create depth and hierarchy. The atmosphere should be **Trustworthy** yet **Forward-looking**, suitable for a logistics and customs data platform.

- **Vibe:** Sleek, high-tech, clean, organized.
- **Lighting:** Dark mode default with subtle gradients to break monotony. "Space" or "Deep Ocean" feel.

## 2. Color Palette & Roles

### Primary Colors

- **Deep Void Navy (#0B1120)**: Main background color. Deep and immersive.
- **Glass Slate (#1E293B)**: Secondary background for cards/panels with partial opacity (e.g., bg-slate-800/50).
- **Electric Blue (#3B82F6)**: Primary action color (Buttons, active states, key data points).

### Support Colors

- **Success Emerald (#10B981)**: For "Cleared" or positive statuses.
- **Warning Amber (#F59E0B)**: For "Pending" or attention-needed items.
- **Error Rose (#F43F5E)**: For "Rejected" or error states.
- **Text White (#F8FAFC)**: Primary text for high readability.
- **Text Muted (#94A3B8)**: Secondary text, metadata, labels.

## 3. Typography Rules

- **Font Family**: 'Inter', sans-serif. Clean, geometric, highly readable.
- **Hierarchy**:
  - **H1/Display**: Bold, Tight tracking. Used for KPIs.
  - **H2/Section**: SemiBold.
  - **Body**: Regular. High legibility for data tables.
  - **Monospace**: For Codes (HBL, MBL, Cargo tracking numbers).

## 4. Component Stylings

- **Glass Cards**:
  - Background: `rgba(30, 41, 59, 0.7)` (Tailwind: `bg-slate-800/70`)
  - Blur: `backdrop-blur-md`
  - Border: 1px solid `rgba(255, 255, 255, 0.1)` (Tailwind: `border border-white/10`)
  - Shadow: `shadow-lg`

- **Buttons**:
  - **Primary**: Electric Blue gradient or solid. Rounded-lg.
  - **Secondary**: Ghost/Outline style with white/20 border.

- **Tables**:
  - **Header**: Sticky, Glass background.
  - **Rows**: Hover effect `hover:bg-white/5`. Borderless or subtle dividers.

## 5. Layout Principles

- **Sidebar**: Collapsible, dark glass effect, clear navigation icons.
- **Grid**: Responsive grid for Dashboard widgets.
- **Whitespace**: Generous padding (p-6, p-8) inside cards to avoid clutter.
