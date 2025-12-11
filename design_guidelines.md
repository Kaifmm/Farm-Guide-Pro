# Farmer Assistant Web App - Design Guidelines

## Design Approach

**System-Based Approach** - Material Design principles adapted for agricultural context
- Information-dense, data-heavy application requiring clarity and efficiency
- Mobile-first design (farmers primarily use phones in field)
- Function over decoration: Every element serves farmer's productivity needs

## Typography System

**Font Families:**
- Primary: Inter (via Google Fonts) - for UI, data tables, forms
- Secondary: Poppins (via Google Fonts) - for headings, hero text

**Type Scale:**
- Hero/Dashboard Cards: text-2xl to text-3xl, font-semibold
- Section Headings: text-xl, font-semibold
- Data Tables Headers: text-sm, font-medium, uppercase tracking-wide
- Body/Data: text-base
- Metadata (units, timestamps): text-sm, opacity-70

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, and 8
- Card padding: p-6
- Section spacing: mb-8
- Component gaps: gap-4
- Button padding: px-6 py-3

**Grid Structure:**
- Desktop: max-w-7xl container, 12-column grid
- Dashboard cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Data tables: full-width with horizontal scroll on mobile
- Marketplace listings: grid-cols-1 sm:grid-cols-2 lg:grid-cols-3

## Component Library

### Navigation
- **Top Nav:** Sticky, full-width with logo left, main links center, profile/settings right
- **Mobile:** Hamburger menu with slide-out drawer
- **Icons:** Heroicons (outline for inactive, solid for active states)

### Dashboard Home
- **Weather Card:** Large featured card (spans 2 columns on desktop) with current conditions, location dropdown, and 3-day preview
- **Quick Action Grid:** 6 large touch-friendly buttons in 2x3 grid (mobile) / 3x2 grid (desktop), each with icon + label
- **No Hero Image** - Dashboard is data-centric, immediate utility focus

### Data Tables (Crop Prices)
- **Header Row:** Sticky on scroll, elevated shadow
- **Row Structure:** Item name (bold) | Today's price (prominent) | Yesterday's price (subdued) | Unit (small, right-aligned)
- **Price Changes:** Show +/- indicators with directional arrows
- **Filters:** Chip-based selection (Vegetables, Fruits, Crops) above table
- **Market Selector:** Prominent dropdown in table header

### Weather Page
- **7-Day Forecast:** Horizontal scrollable cards on mobile, grid layout on desktop
- **Each Card:** Day name, weather icon (large), high/low temps, rain %, wind speed
- **Additional Details:** Separate section below with sunrise/sunset, humidity, pressure in stat boxes

### Chatbot Interface
- **Layout:** Split view - 25% left sidebar (quick prompts), 75% chat area
- **Quick Prompts:** Vertical list of clickable suggestion cards
- **Messages:** Left-aligned (bot) with subtle background, right-aligned (user) with contrasting treatment
- **Input:** Fixed bottom bar with text input + send button

### Farming Guides
- **Crop Cards:** Image thumbnail (if available, placeholder otherwise), crop name, brief description
- **Detail View:** Tabbed interface (Overview, Sowing, Irrigation, Fertilizer, Harvest) for organized information
- **Data Format:** Definition list style (dt/dd) for key-value pairs

### Government Schemes
- **Card Layout:** Each scheme as expandable card
- **Headers:** Scheme name + eligibility badge
- **Content:** Collapsible sections for details, documents needed, application process
- **CTA:** "Apply Now" button with external link icon

### Marketplace
- **Listing Cards:** Photo, crop type, quantity, price, seller location, contact button
- **Post Form:** Multi-step form (Crop Details → Pricing → Contact Info)
- **Filters:** Sidebar (desktop) / top dropdown (mobile) for Buy/Sell, Crop type, Location

## Form Elements
- **Inputs:** Outlined style, rounded-lg, focus ring with increased border width
- **Dropdowns:** Native select styled with custom arrow icon
- **Buttons:** 
  - Primary: Solid, rounded-lg, font-medium, shadow-sm
  - Secondary: Outlined, same shape
  - Icon buttons: Circular or square with p-2
- **Search Bars:** Prefixed with search icon, clear button when populated

## Cards & Containers
- **Standard Card:** rounded-xl, shadow-md, p-6
- **Elevated Card:** shadow-lg for primary/featured content
- **Bordered Card:** border-2 instead of shadow for secondary content

## Icons
- **Library:** Heroicons via CDN
- **Usage:** 
  - Navigation: w-6 h-6
  - Quick actions: w-8 h-8
  - Inline with text: w-5 h-5
  - Data table indicators: w-4 h-4

## Responsive Behavior
- **Mobile First:** All layouts stack to single column on mobile
- **Breakpoints:** sm (640px), md (768px), lg (1024px), xl (1280px)
- **Touch Targets:** Minimum 44x44px for all interactive elements
- **Data Tables:** Horizontal scroll container on mobile with sticky first column

## Accessibility
- ARIA labels on all icon-only buttons
- Form labels always visible (no placeholder-only inputs)
- Focus indicators on all interactive elements (ring-2)
- Semantic HTML (nav, main, article, section)
- Sufficient contrast ratios (AA standard minimum)

## Images
**No large hero image** - This is a utility application where immediate access to data and functions is paramount. 

**Images Used:**
- Weather icons: Standard weather condition icons (sun, clouds, rain, etc.)
- Crop thumbnails: Small square images (96x96px) in Farming Guides and Marketplace listings
- Placeholder pattern: Use subtle geometric pattern or solid background when no image available
- Profile avatars: Circular, 40x40px in navigation and marketplace seller info

## Animations
**Minimal and purposeful only:**
- Page transitions: Simple fade (200ms)
- Card hover: Subtle lift (translateY(-2px), transition-transform duration-200)
- Loading states: Skeleton screens for data tables, spinner for async operations
- No decorative animations that distract from data consumption