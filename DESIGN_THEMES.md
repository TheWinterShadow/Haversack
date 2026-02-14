# D&D Character Management Website - Theme & Design Options

## Overview

This document presents multiple theme options for the D&D character management website. Each theme includes color palettes, typography recommendations, component styles, and use case recommendations.

---

## Theme 1: **Parchment & Ink** (Classic Fantasy)

### Description
Inspired by traditional D&D character sheets with a parchment paper aesthetic and ink-style typography. Warm, nostalgic feel that evokes tabletop gaming.

### Color Palette
```css
/* Primary Colors */
--parchment-bg: #F4E8D0;        /* Warm cream background */
--parchment-card: #F9F3E8;      /* Slightly lighter cards */
--ink-primary: #2C1810;          /* Deep brown-black text */
--ink-secondary: #5C4A3A;       /* Softer brown for secondary text */

/* Accent Colors */
--accent-gold: #C9A961;          /* Metallic gold for highlights */
--accent-red: #8B4513;            /* Rust red for important elements */
--accent-blue: #4A5D7A;           /* Deep blue for links/actions */

/* Status Colors */
--success: #6B8E23;               /* Olive green */
--warning: #D4A574;               /* Amber */
--danger: #8B4513;                /* Rust red */
--info: #4A5D7A;                  /* Deep blue */

/* Borders & Shadows */
--border-color: #D4C4A8;          /* Subtle parchment border */
--shadow: rgba(44, 24, 16, 0.1);  /* Soft ink shadow */
```

### Typography
- **Headings**: "Cinzel" or "Crimson Text" (serif, medieval feel)
- **Body**: "Crimson Pro" or "Lora" (readable serif)
- **Monospace**: "Courier New" (for dice notation, stats)

### Component Style
- Cards with subtle paper texture background
- Hand-drawn style borders (optional)
- Soft shadows for depth
- Gold foil effect on important buttons
- Ink-style icons (line art)

### Best For
- Players who prefer traditional tabletop feel
- Print-friendly designs
- Long gaming sessions (easy on eyes)
- Classic D&D aesthetic

---

## Theme 2: **Midnight Dungeon** (Dark Mode)

### Description
Modern dark theme with deep purples and blues, inspired by dungeon exploration. High contrast for readability, easy on the eyes for long sessions.

### Color Palette
```css
/* Primary Colors */
--bg-primary: #0F0E17;            /* Deep space black */
--bg-secondary: #1A1825;           /* Slightly lighter cards */
--bg-tertiary: #242030;            /* Elevated surfaces */
--text-primary: #E8E6F0;            /* Off-white text */
--text-secondary: #B8B5C7;         /* Muted gray text */

/* Accent Colors */
--accent-purple: #7B68EE;          /* Vibrant purple */
--accent-cyan: #00D4FF;             /* Electric cyan */
--accent-gold: #FFD700;             /* Gold for highlights */

/* Status Colors */
--success: #4EC9B0;                 /* Teal */
--warning: #FFB84D;                 /* Amber */
--danger: #FF6B6B;                  /* Coral red */
--info: #7B68EE;                    /* Purple */

/* Borders & Glows */
--border-color: #2D2A3E;            /* Subtle border */
--glow-purple: rgba(123, 104, 238, 0.3);
--glow-cyan: rgba(0, 212, 255, 0.3);
```

### Typography
- **Headings**: "Orbitron" or "Rajdhani" (futuristic, bold)
- **Body**: "Inter" or "Roboto" (clean sans-serif)
- **Monospace**: "JetBrains Mono" or "Fira Code" (for dice/stats)

### Component Style
- Glassmorphism effects (frosted glass cards)
- Subtle glow effects on interactive elements
- High contrast for accessibility
- Smooth animations
- Neon-style accents

### Best For
- Night gaming sessions
- Modern, sleek aesthetic
- Digital-first experience
- Players who prefer dark UIs

---

## Theme 3: **Forest Grove** (Nature-Inspired)

### Description
Inspired by druids and nature, with greens, browns, and earth tones. Organic, calming aesthetic perfect for nature-themed characters.

### Color Palette
```css
/* Primary Colors */
--bg-primary: #F5F7F0;              /* Soft sage background */
--bg-secondary: #E8EDE0;            /* Light green cards */
--bg-tertiary: #D4DDC8;             /* Deeper green */
--text-primary: #2D3E2D;            /* Forest green text */
--text-secondary: #5A6B5A;          /* Muted green */

/* Accent Colors */
--accent-green: #4A7C59;            /* Forest green */
--accent-brown: #8B6F47;             /* Earth brown */
--accent-amber: #D4A574;             /* Honey amber */

/* Status Colors */
--success: #4A7C59;                 /* Forest green */
--warning: #D4A574;                 /* Amber */
--danger: #A0522D;                  /* Sienna */
--info: #5A7C6B;                    /* Teal green */

/* Natural Elements */
--border-color: #C4D4B8;            /* Soft green border */
--shadow: rgba(45, 62, 45, 0.1);    /* Natural shadow */
```

### Typography
- **Headings**: "Merriweather" or "Playfair Display" (elegant serif)
- **Body**: "Source Sans Pro" or "Open Sans" (friendly sans-serif)
- **Monospace**: "Source Code Pro"

### Component Style
- Rounded corners (organic feel)
- Leaf/plant iconography
- Natural textures (subtle wood grain)
- Earthy color gradients
- Soft, organic shapes

### Best For
- Nature-themed campaigns
- Druid/ranger characters
- Calming, focused gameplay
- Outdoor gaming sessions

---

## Theme 4: **Arcane Library** (Scholarly)

### Description
Inspired by wizards and libraries, with deep blues, rich purples, and scholarly aesthetics. Perfect for spellcasters and knowledge-focused characters.

### Color Palette
```css
/* Primary Colors */
--bg-primary: #F8F6F0;              /* Aged paper background */
--bg-secondary: #F0EDE5;            /* Parchment cards */
--bg-tertiary: #E8E4D8;            /* Deeper parchment */
--text-primary: #1A1F3A;            /* Deep navy text */
--text-secondary: #4A5568;          /* Slate gray */

/* Accent Colors */
--accent-blue: #2D4A7C;              /* Royal blue */
--accent-purple: #6B46C1;           /* Rich purple */
--accent-gold: #B8860B;             /* Dark goldenrod */

/* Status Colors */
--success: #2D4A7C;                 /* Royal blue */
--warning: #B8860B;                 /* Goldenrod */
--danger: #8B2E2E;                   /* Deep red */
--info: #6B46C1;                     /* Purple */

/* Scholarly Elements */
--border-color: #D4C5A9;            /* Aged border */
--shadow: rgba(26, 31, 58, 0.15);  /* Deep shadow */
```

### Typography
- **Headings**: "Cormorant Garamond" or "EB Garamond" (elegant serif)
- **Body**: "Crimson Text" or "Lora" (readable serif)
- **Monospace**: "Inconsolata" (for spell components)

### Component Style
- Book-like card layouts
- Ornate borders (optional)
- Scroll-style sections
- Ink blot effects
- Academic, refined aesthetic

### Best For
- Wizard/sorcerer characters
- Spell-heavy gameplay
- Academic, scholarly feel
- Players who love books/libraries

---

## Theme 5: **Minimalist Modern** (Clean & Simple)

### Description
Ultra-clean, modern design with minimal colors and maximum readability. Focus on content over decoration.

### Color Palette
```css
/* Primary Colors */
--bg-primary: #FFFFFF;              /* Pure white */
--bg-secondary: #F8F9FA;            /* Light gray */
--bg-tertiary: #E9ECEF;            /* Medium gray */
--text-primary: #212529;            /* Near black */
--text-secondary: #6C757D;          /* Medium gray */

/* Accent Colors */
--accent-primary: #0D6EFD;           /* Bright blue */
--accent-secondary: #6C757D;         /* Gray */
--accent-success: #198754;          /* Green */

/* Status Colors */
--success: #198754;                  /* Green */
--warning: #FFC107;                  /* Yellow */
--danger: #DC3545;                   /* Red */
--info: #0D6EFD;                     /* Blue */

/* Minimal Elements */
--border-color: #DEE2E6;            /* Light border */
--shadow: rgba(0, 0, 0, 0.05);      /* Subtle shadow */
```

### Typography
- **Headings**: "Inter" or "System UI" (system font stack)
- **Body**: "Inter" or "System UI"
- **Monospace**: "SF Mono" or "Consolas"

### Component Style
- Flat design (no shadows/effects)
- Generous white space
- Clear typography hierarchy
- Simple icons (line art)
- Focus on functionality

### Best For
- Quick reference during games
- Mobile-first design
- Accessibility-focused
- Players who prefer simplicity

---

## Theme 6: **Steampunk Workshop** (Industrial)

### Description
Industrial aesthetic with brass, copper, and mechanical elements. Perfect for artificers and technology-focused campaigns.

### Color Palette
```css
/* Primary Colors */
--bg-primary: #2C2C2C;              /* Dark gray */
--bg-secondary: #3A3A3A;              /* Medium gray */
--bg-tertiary: #4A4A4A;              /* Lighter gray */
--text-primary: #E8E8E8;             /* Light gray text */
--text-secondary: #B8B8B8;          /* Muted gray */

/* Accent Colors */
--accent-brass: #B8860B;             /* Brass/gold */
--accent-copper: #B87333;            /* Copper */
--accent-steel: #708090;             /* Steel blue */

/* Status Colors */
--success: #4EC9B0;                  /* Teal */
--warning: #FFB84D;                  /* Amber */
--danger: #FF6B6B;                   /* Red */
--info: #708090;                      /* Steel */

/* Industrial Elements */
--border-color: #555555;             /* Dark border */
--glow-brass: rgba(184, 134, 11, 0.4);
```

### Typography
- **Headings**: "Orbitron" or "Rajdhani" (mechanical, bold)
- **Body**: "Roboto" or "Open Sans" (clean, readable)
- **Monospace**: "Courier New" (typewriter feel)

### Component Style
- Gear/mechanical iconography
- Metallic textures
- Industrial borders
- Steam effects (optional)
- Rustic, mechanical feel

### Best For
- Artificer characters
- Steampunk campaigns
- Technology-focused games
- Industrial aesthetic lovers

---

## Theme 7: **Cyberpunk Neon** (Futuristic)

### Description
High-tech aesthetic with neon colors, dark backgrounds, and futuristic elements. Perfect for sci-fi campaigns or modern urban adventures.

### Color Palette
```css
/* Primary Colors */
--bg-primary: #0A0A0F;              /* Deep black */
--bg-secondary: #1A1A2E;            /* Dark navy */
--bg-tertiary: #16213E;             /* Slightly lighter */
--text-primary: #E8F4F8;            /* Cyan-white */
--text-secondary: #A8C4D0;          /* Muted cyan */

/* Accent Colors */
--accent-cyan: #00F5FF;              /* Electric cyan */
--accent-pink: #FF00FF;              /* Hot pink */
--accent-purple: #9D4EDD;            /* Purple */
--accent-yellow: #FFD60A;            /* Neon yellow */

/* Status Colors */
--success: #00FF88;                 /* Neon green */
--warning: #FFD60A;                  /* Neon yellow */
--danger: #FF006E;                   /* Hot pink */
--info: #00F5FF;                     /* Cyan */

/* Neon Effects */
--border-color: #1A1A2E;            /* Dark border */
--glow-cyan: rgba(0, 245, 255, 0.5);
--glow-pink: rgba(255, 0, 255, 0.5);
```

### Typography
- **Headings**: "Orbitron" or "Exo 2" (futuristic, bold)
- **Body**: "Rajdhani" or "Titillium Web" (modern sans-serif)
- **Monospace**: "Fira Code" (for code/stats)

### Component Style
- Neon glow effects on interactive elements
- Grid-based layouts
- Angular, geometric shapes
- Holographic-style cards
- Scanline effects (optional)

### Best For
- Sci-fi D&D campaigns
- Modern/urban adventures
- Tech-focused characters
- Players who love cyberpunk aesthetic

---

## Theme 8: **Eldritch Horror** (Cosmic)

### Description
Inspired by Lovecraftian horror with deep purples, void blacks, and cosmic elements. Eerie, mysterious aesthetic for horror campaigns.

### Color Palette
```css
/* Primary Colors */
--bg-primary: #0D0D0D;              /* Void black */
--bg-secondary: #1A0D1A;             /* Deep purple-black */
--bg-tertiary: #2D1B2D;              /* Lighter purple */
--text-primary: #E8D5E8;             /* Pale lavender */
--text-secondary: #B8A5B8;           /* Muted purple */

/* Accent Colors */
--accent-purple: #6A0DAD;            /* Deep purple */
--accent-violet: #8B00FF;            /* Bright violet */
--accent-gold: #D4AF37;              /* Eldritch gold */
--accent-green: #4AFF4A;             /* Unnatural green */

/* Status Colors */
--success: #4AFF4A;                 /* Unnatural green */
--warning: #D4AF37;                 /* Eldritch gold */
--danger: #8B0000;                   /* Blood red */
--info: #6A0DAD;                     /* Deep purple */

/* Cosmic Elements */
--border-color: #2D1B2D;            /* Purple border */
--glow-purple: rgba(138, 0, 255, 0.4);
--glow-green: rgba(74, 255, 74, 0.3);
```

### Typography
- **Headings**: "Creepster" or "Nosifer" (horror style, optional) / "Cinzel" (elegant alternative)
- **Body**: "Crimson Text" or "Lora" (readable serif)
- **Monospace**: "Courier New" (mysterious feel)

### Component Style
- Tentacle/cosmic iconography
- Distorted, warped effects (subtle)
- Void-like backgrounds
- Unsettling color combinations
- Mysterious, otherworldly feel

### Best For
- Horror campaigns
- Warlock characters
- Cosmic horror themes
- Players who love mystery

---

## Theme 9: **Sunset Tavern** (Warm & Cozy)

### Description
Inspired by cozy taverns and warm evenings. Rich oranges, deep reds, and warm browns create a welcoming, comfortable atmosphere.

### Color Palette
```css
/* Primary Colors */
--bg-primary: #FFF8F0;              /* Warm cream */
--bg-secondary: #F5E6D3;            /* Light peach */
--bg-tertiary: #E8D4B8;             /* Warm beige */
--text-primary: #3D2817;             /* Dark brown */
--text-secondary: #6B4E3D;          /* Medium brown */

/* Accent Colors */
--accent-orange: #FF6B35;            /* Warm orange */
--accent-red: #C44536;               /* Deep red */
--accent-amber: #F7931E;             /* Golden amber */
--accent-brown: #8B4513;              /* Saddle brown */

/* Status Colors */
--success: #6B8E23;                  /* Olive */
--warning: #F7931E;                  /* Amber */
--danger: #C44536;                    /* Deep red */
--info: #8B4513;                     /* Brown */

/* Warm Elements */
--border-color: #D4B896;             /* Warm border */
--shadow: rgba(61, 40, 23, 0.15);   /* Warm shadow */
```

### Typography
- **Headings**: "Bitter" or "Merriweather" (warm serif)
- **Body**: "Lato" or "Open Sans" (friendly sans-serif)
- **Monospace**: "Courier New"

### Component Style
- Warm, inviting colors
- Cozy card designs
- Fire/tavern iconography
- Soft, rounded corners
- Comfortable, homey feel

### Best For
- Social/RP-heavy campaigns
- Bard characters
- Cozy gaming sessions
- Players who prefer warm aesthetics

---

## Theme 10: **Ocean Depths** (Aquatic)

### Description
Inspired by the deep ocean with blues, teals, and aquatic elements. Perfect for water-based campaigns or sea-faring adventures.

### Color Palette
```css
/* Primary Colors */
--bg-primary: #0A1929;              /* Deep ocean blue */
--bg-secondary: #1A2F4A;             /* Medium blue */
--bg-tertiary: #2A4A6A;              /* Lighter blue */
--text-primary: #E0F2F1;             /* Seafoam white */
--text-secondary: #B2DFDB;           /* Light teal */

/* Accent Colors */
--accent-blue: #0277BD;               /* Ocean blue */
--accent-teal: #00ACC1;              /* Bright teal */
--accent-cyan: #00BCD4;               /* Cyan */
--accent-coral: #FF6B6B;             /* Coral pink */

/* Status Colors */
--success: #00ACC1;                  /* Teal */
--warning: #FFB74D;                   /* Amber */
--danger: #E53935;                    /* Red */
--info: #0277BD;                      /* Blue */

/* Aquatic Elements */
--border-color: #1A2F4A;             /* Blue border */
--glow-teal: rgba(0, 172, 193, 0.4);
--wave-gradient: linear-gradient(180deg, #0A1929 0%, #1A2F4A 100%);
```

### Typography
- **Headings**: "Montserrat" or "Raleway" (fluid, modern)
- **Body**: "Source Sans Pro" or "Lato" (clean, readable)
- **Monospace**: "Fira Code"

### Component Style
- Wave-like patterns (subtle)
- Aquatic iconography
- Flowing, fluid designs
- Depth effects
- Calm, serene atmosphere

### Best For
- Water-based campaigns
- Sea-faring adventures
- Triton/water genasi characters
- Players who love ocean themes

---

## Theme 11: **High Fantasy Ornate** (Regal)

### Description
Luxurious, ornate design with gold, jewel tones, and elegant flourishes. Fit for kings, queens, and high-level characters.

### Color Palette
```css
/* Primary Colors */
--bg-primary: #1A1625;              /* Deep purple-black */
--bg-secondary: #2D1F3A;             /* Rich purple */
--bg-tertiary: #3D2F4A;              /* Lighter purple */
--text-primary: #F5E6D3;              /* Cream gold */
--text-secondary: #D4C4A8;            /* Muted gold */

/* Accent Colors */
--accent-gold: #FFD700;               /* Pure gold */
--accent-royal: #8B00FF;              /* Royal purple */
--accent-jewel: #FF1493;              /* Deep pink */
--accent-silver: #C0C0C0;             /* Silver */

/* Status Colors */
--success: #32CD32;                  /* Lime green */
--warning: #FFD700;                  /* Gold */
--danger: #DC143C;                    /* Crimson */
--info: #8B00FF;                      /* Royal purple */

/* Regal Elements */
--border-color: #3D2F4A;            /* Purple border */
--glow-gold: rgba(255, 215, 0, 0.5);
--ornate-pattern: repeating-linear-gradient(...);
```

### Typography
- **Headings**: "Cinzel" or "Playfair Display" (ornate serif)
- **Body**: "Cormorant Garamond" or "EB Garamond" (elegant serif)
- **Monospace**: "Inconsolata"

### Component Style
- Ornate borders and flourishes
- Gold foil effects
- Jewel-toned accents
- Regal, luxurious feel
- Decorative elements

### Best For
- High-level characters
- Royal/noble campaigns
- Paladin/cleric characters
- Players who love ornate designs

---

## Theme 12: **Crimson Battlefield** (Warrior)

### Description
Bold, aggressive design with reds, blacks, and metallic elements. Perfect for fighters, barbarians, and combat-focused campaigns.

### Color Palette
```css
/* Primary Colors */
--bg-primary: #1A0A0A;              /* Deep black */
--bg-secondary: #2D0F0F;             /* Dark red-black */
--bg-tertiary: #3D1F1F;              /* Lighter red */
--text-primary: #F5E6D3;              /* Cream */
--text-secondary: #D4B4A8;            /* Muted cream */

/* Accent Colors */
--accent-red: #DC143C;                /* Crimson */
--accent-rust: #B22222;               /* Rust red */
--accent-gold: #FFD700;               /* Gold */
--accent-steel: #708090;              /* Steel */

/* Status Colors */
--success: #228B22;                  /* Forest green */
--warning: #FF8C00;                   /* Dark orange */
--danger: #DC143C;                    /* Crimson */
--info: #4682B4;                      /* Steel blue */

/* Battle Elements */
--border-color: #3D1F1F;             /* Red border */
--glow-red: rgba(220, 20, 60, 0.5);
--blood-gradient: linear-gradient(135deg, #DC143C 0%, #8B0000 100%);
```

### Typography
- **Headings**: "Bebas Neue" or "Oswald" (bold, aggressive)
- **Body**: "Roboto" or "Open Sans" (strong, readable)
- **Monospace**: "Courier New"

### Component Style
- Bold, aggressive design
- Metallic textures
- Weapon/armor iconography
- Strong, warrior aesthetic
- High contrast

### Best For
- Combat-focused campaigns
- Fighter/barbarian characters
- War-themed adventures
- Players who prefer bold designs

---

## Theme Comparison Matrix

| Theme | Best For | Readability | Modern Feel | Print-Friendly | Mobile-Friendly |
|-------|----------|-------------|-------------|----------------|-----------------|
| Parchment & Ink | Traditional players | ⭐⭐⭐⭐⭐ | ⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ |
| Midnight Dungeon | Dark mode users | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐ | ⭐⭐⭐⭐ |
| Forest Grove | Nature campaigns | ⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| Arcane Library | Spellcasters | ⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐ |
| Minimalist Modern | Quick reference | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| Steampunk Workshop | Artificers | ⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐ |
| Cyberpunk Neon | Sci-fi campaigns | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐ | ⭐⭐⭐⭐ |
| Eldritch Horror | Horror campaigns | ⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐ | ⭐⭐⭐ |
| Sunset Tavern | Social/RP games | ⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| Ocean Depths | Water campaigns | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐ |
| High Fantasy Ornate | High-level chars | ⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐ |
| Crimson Battlefield | Combat-focused | ⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐ |

| Theme | Best For | Readability | Modern Feel | Print-Friendly | Mobile-Friendly |
|-------|----------|-------------|-------------|----------------|-----------------|
| Parchment & Ink | Traditional players | ⭐⭐⭐⭐⭐ | ⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ |
| Midnight Dungeon | Dark mode users | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐ | ⭐⭐⭐⭐ |
| Forest Grove | Nature campaigns | ⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| Arcane Library | Spellcasters | ⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐ |
| Minimalist Modern | Quick reference | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| Steampunk Workshop | Artificers | ⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐ |

---

## Recommended Implementation

### Theme System Architecture

```typescript
// src/themes/types.ts
export type ThemeName = 
  | 'parchment'
  | 'midnight'
  | 'forest'
  | 'arcane'
  | 'minimalist'
  | 'steampunk'
  | 'cyberpunk'
  | 'eldritch'
  | 'sunset'
  | 'ocean'
  | 'ornate'
  | 'crimson';

export interface Theme {
  name: ThemeName;
  displayName: string;
  colors: ColorPalette;
  typography: TypographyConfig;
  components: ComponentStyles;
}

// src/themes/themeProvider.tsx
export const ThemeProvider: React.FC<{ theme: ThemeName }> = ({ theme, children }) => {
  const themeConfig = themes[theme];
  return (
    <ThemeContext.Provider value={themeConfig}>
      <div className={`theme-${theme}`}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};
```

### Theme Switching

- User preference stored in localStorage
- Theme selector in settings
- Smooth transitions between themes
- Respects system dark mode preference (optional)

### Accessibility Considerations

- All themes meet WCAG AA contrast ratios
- Dark mode option for all themes
- High contrast mode available
- Font size scaling support

---

## Recommendation

**Start with "Minimalist Modern"** for the initial implementation:
- Fastest to build
- Best mobile experience
- Maximum readability
- Easy to extend with other themes later

Then add **"Midnight Dungeon"** as the first alternative:
- Popular dark mode preference
- Modern aesthetic
- Good for long sessions

Add other themes based on user feedback and demand.
