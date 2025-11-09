# Wabi-Sabi Perfume Website - Project Outline

## File Structure
```
/mnt/okcomputer/output/
├── index.html              # Main landing page with hero and fragrance cards
├── story.html              # Brand narrative and lifestyle imagery
├── main.js                 # Core JavaScript functionality
├── resources/              # Images and media assets
│   ├── hero-dawn.png       # Hero section background
│   ├── silence-porcelain.png   # Silence fragrance card
│   ├── shadow-stone.png    # Shadow fragrance card
│   ├── stillness-statue.png    # Stillness fragrance card
│   ├── tatami-corner.png   # Lifestyle imagery
│   ├── pottery-fissures.png    # Brand story imagery
│   └── ginkgo-leaves.png   # Seasonal imagery
├── interaction.md          # Interaction design documentation
├── design.md              # Design style guide
└── outline.md             # This project outline
```

## Page Structure & Content

### index.html - Main Landing Page
**Purpose**: Create immediate emotional impact and showcase the three fragrances

**Sections**:
1. **Hero Area** (Full Screen)
   - AI-generated dawn scene with perfume bottle in mist
   - Animated headline: "Beauty in what vanishes"
   - Incense smoke particle effects
   - Subtle scroll indicator

2. **Fragrance Collection** (3 Cards)
   - **Silence**: White tea, dry sandalwood
     - Image: Steam over cracked porcelain
     - Haiku: "Steam whispers silence / porcelain cracks hold stories / tea leaves drift downward"
     - Interactive "Shop Now" button with fill animation
   
   - **Shadow**: Cool moss, rain-soaked air
     - Image: Dew on dark stone
     - Haiku: "Dew clings to darkness / stone remembers every step / moss grows in silence"
     - Interactive button with ripple effect
   
   - **Stillness**: Warm slate, temple incense
     - Image: Weathered statue in bamboo shade
     - Haiku: "Stone Buddha sits still / bamboo shadows dance slowly / incense fades to peace"
     - Interactive button with shadow movement

3. **Brand Introduction** (Brief)
   - Short poetic text about finding beauty in impermanence
   - Transition to story page

### story.html - Brand Narrative
**Purpose**: Deepen the philosophical connection and showcase lifestyle imagery

**Sections**:
1. **Philosophy Section**
   - Wabi-Sabi principles explained through scent
   - Text about transience and beauty

2. **Lifestyle Mood Board** (Infinite Scroll)
   - **Tatami Corners**: Minimal tea ceremony spaces
   - **Pottery Fissures**: Close-ups of cracked ceramics and kintsugi
   - **Fallen Ginkgo Leaves**: Seasonal imagery of natural cycles
   - Caption: "Slow scent for slower time"

3. **Brand Values**
   - Sustainability and natural ingredients
   - Artisanal craftsmanship
   - Mindful consumption

## Technical Implementation

### Core Libraries Integration
- **Anime.js**: Text animations, card interactions, page transitions
- **P5.js**: Incense smoke particles, floating elements
- **Pixi.js**: Advanced atmospheric effects in hero section
- **Matter.js**: Physics-based card floating and interactions
- **Splide**: Smooth lifestyle imagery carousel

### Interactive Features
1. **Touch-Based Navigation**
   - Swipe gestures between sections
   - Translucent stone navigation icon
   - Smooth page transitions

2. **Fragrance Card Interactions**
   - Gentle expansion on touch
   - Color-fill animations for buttons
   - Subtle haptic-like visual feedback

3. **Atmospheric Effects**
   - Scroll-responsive smoke animation
   - Breathing-like text pulsing
   - Gentle particle systems

### Mobile Optimization
- **Vertical Flow**: Content optimized for mobile scrolling
- **Touch Targets**: Minimum 44px for all interactive elements
- **Performance**: Lazy loading, optimized animations
- **Accessibility**: High contrast ratios, screen reader support

## Content Strategy

### Text Content
- **Poetic Language**: Haiku-inspired descriptions
- **Minimal Text**: Short, impactful phrases
- **Philosophical Depth**: Meaningful content about Wabi-Sabi principles
- **Accessibility**: Alt text for all images, semantic HTML

### Visual Content
- **AI-Generated Images**: Custom illustrations for each fragrance
- **Consistent Aesthetic**: Unified Wabi-Sabi visual language
- **Texture Focus**: Emphasis on natural materials and aging
- **Atmospheric Quality**: Dreamy, contemplative mood

## User Experience Flow

### First Visit
1. **Hero Impact**: Immediate emotional connection through dawn imagery
2. **Fragrance Discovery**: Explore three scents through interactive cards
3. **Philosophy Introduction**: Brief brand story and values
4. **Deep Dive**: Optional navigation to full brand story

### Return Visits
- **Remembered Preferences**: Local storage for favorite fragrance
- **Smooth Navigation**: Gesture-based interface feels natural
- **Atmospheric Consistency**: Maintains zen-like mood throughout

## Performance Considerations

### Loading Strategy
- **Critical Path**: Hero image and main text load first
- **Progressive Enhancement**: Advanced effects load after core content
- **Image Optimization**: Compressed assets with WebP fallbacks
- **Animation Performance**: CSS transforms over layout changes

### Accessibility
- **Semantic HTML**: Proper heading structure and landmarks
- **Keyboard Navigation**: Full functionality without touch
- **Screen Reader Support**: Descriptive text and ARIA labels
- **Motion Sensitivity**: Respect for reduced motion preferences

## Success Metrics

### User Engagement
- **Time on Page**: Contemplative browsing expected
- **Interaction Rate**: Card touches and swipe navigation
- **Page Flow**: Natural progression from hero to story

### Technical Performance
- **Load Time**: Under 3 seconds on mobile networks
- **Animation Smoothness**: 60fps for all interactions
- **Accessibility Score**: WCAG 2.1 AA compliance

This outline provides a comprehensive roadmap for creating a deeply atmospheric, philosophically rich perfume website that honors Wabi-Sabi principles while delivering a modern, accessible mobile experience.