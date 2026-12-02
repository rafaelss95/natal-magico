# Product Requirement Document (PRD)
# Site: Ateliê Espaço Criativo

## 1. Project Overview

### 1.1 Project Name
Website institucional e de vendas para **Ateliê Espaço Criativo** - specialist in personalized party favors and lembrancinhas.

### 1.2 Project Goal
Create a modern, responsive website that captures the visual identity of the Instagram profile @atelieespacocriativo__ and converts visitors into customers through showcase of work, service information, and contact integration.

### 1.3 Target Audience
- Parents planning children's birthdays (boys & girls)
- Party planners
- People seeking gender reveal and baptism favors
- Anyone in Brazil looking for personalized favores/lembrancinhas

### 1.4 Success Metrics
- Visitor-to-contact conversion rate
- WhatsApp click-through rate
- Time on site
- Portfolio item views

---

## 2. Visual Identity Analysis (from Instagram)

### 2.1 Color Palette (inferred from posts/highlights)
- **Primary**: Likely pastel/soft colors (pinks, blues, yellows) suitable for kids/festivities
- **Secondary**: Complementary festive colors (gold, white)
- **Accent**: Contrast colors for buttons/CTAs

### 2.2 Typography
- Playful, rounded sans-serif for headings
- Clean, readable serif or sans-serif for body text
- Possible handwritten/script font for logos/accents

### 2.3 Imagery Style
- High-quality product photography of favors
- Lifestyle shots of parties/decorations
- Behind-the-scenes crafting process
- Boy/gender-specific and girl themes
- Clean, bright styling

### 2.4 Tone of Voice
- Warm, creative, celebratory
- Personalized and attentive
- Professional yet approachable
- Focus on transformation of events into memories

---

## 3. Required Pages & Sections

### 3.1 Homepage (Página Inicial)
- Hero section with value proposition: "Transformamos festas em memórias inesquecíveis"
- Featured/favorite work showcase (carousel of best reels/posts)
- Key services icons/shortcards (Envios, Personalização, Atendimento)
- WhatsApp floating button prominently displayed
- Recent posts/Reels grid
- Brief about section

### 3.2 Quem Somos / About
- Story of Ateliê Espaço Criativo
- Mission: Transformar festas em memórias
- Values and differentiation
- Contact information reinforcement

### 3.3 Portfólio / Galery
- Grid/masonry layout of work images
- Filtering by category (Meninos, Meninas, Batizado, Chá Revelação, etc.)
- Clickable items that open modals or dedicated pages
- Reels/video showcase section

### 3.4 Produtos/Serviços
- Categorized offerings:
  - Lembrancinhas Personalizadas (general)
  - Kit Montagem
  - Chá Revelação
  - Batizados
  - Festas Infantis (Meninos/Meninas)
- Description of materials, customization options
- Pricing ranges or "Orçamento sob consulta"

### 3.5 Destaques/Highlights Inspiration
- Replica of Instagram highlights structure:
  - Envios
  - Feedbacks
  - Meninos
  - Meninas
  - Batizado
  - Montando kit
  - Chá revelação
  - Bastidores

### 3.6 depoimentos / Feedbacks
- Customer testimonials section
- Quotes from satisfied clients
- Star ratings or simple feedback cards

### 3.7 Contato / Contact
- WhatsApp direct link (wa.me/+5579999211250)
- Contact form (name, email, phone, event type, message)
- Location/maps (if physical location exists)
- Social media links (Instagram, potentially Facebook/Threads)

### 3.8 Blog/News (Optional)
- Posts about party planning tips
- New product announcements
- Behind-the-scenes content

---

## 4. Functional Requirements

### 4.1 Responsive Design
- Mobile-first approach (primary device for Instagram audience)
- Full functionality on iOS, Android, desktop
- Touch-friendly interactions for gallery

### 4.2 Content Management
- Easy content updates for portfolio items
- Ability to add/remove highlight categories
- News/blog section management (if included)
- WhatsApp number update without code changes

### 4.3 Instagram Integration
- Feed aggregation or manual post showcase
- Reels video embedding
- Automatic highlight/category mapping
- Instagram story-like navigation

### 4.4 Contact Integration
- WhatsApp Business API or direct wa.me link
- Contact form submission to email/CRM
- Quick response facilitation

### 4.5 Performance Optimizations
- Image optimization (WebP, appropriate sizes)
- Lazy loading for gallery
- Fast load times on mobile networks
- SEO basic optimization (local business terms)

### 4.6 Accessibility
- Contrast ratios matching visual identity but meeting WCAG AA
- Keyboard navigation
- Alt text for all images
- Readable fonts sizing

---

## 5. Non-Functional Requirements

### 5.1 Technology Stack Recommendations
- **Frontend**: React + TypeScript or modern HTML/CSS/JS framework
- **CMS**: Headless CMS (Contentful, Sanity) or simple file-based CMS
- **Hosting**: Vercel, Netlify, or AWS S3 + CloudFront
- **Contact**: WhatsApp Business API or form backend (Formspree, Netlify Forms)

### 5.2 Browser Support
- Chrome, Safari, Firefox (latest 2 versions)
- Mobile browsers (iOS Safari, Android Chrome)

### 5.3 Security
- Form spam protection (hCaptcha/ reCAPTCHA)
- Data privacy compliance (LGPD for Brazil)
- Secure WhatsApp link handling

### 5.4 Scalability
- Easy addition of new portfolio items
- New highlight categories
- Seasonal collections

---

## 6. Content Requirements

### 6.1 Copy Text (inferred from Instagram)
- **Hero**: "Transformamos festas em memórias inesquecíveis"
- **Subheading**: "Lembrancinhas personalizadas • Enviamos para todo o Brasil • WhatsApp: +55 79 99992-1250"
- **Service descriptions** based on highlight categories
- **CTAs**: "Orçamento", "Ver Portfólio", "Falar com a Ateliê"

### 6.2 Visual Assets Needed
- Logo file (transparent PNG/SVG)
- High-quality product photos from Instagram
- Favicon
- Hero background imagery
- Icon set for services
- Background patterns/textures

### 6.3 Instagram Content Mapping
- Best 12-16 posts to feature on homepage
- Reels to showcase in video section
- Highlight cover images (8-10 categories)
- Story highlights reorganization for website

---

## 7. User Flows

### 7.1 Discovery Flow
1. User lands on homepage via Google/social
2. Reads hero value proposition
3. Scrolls to portfolio/gallery
4. Clicks on interesting item
5. Views details/modal
6. Clicks WhatsApp or contact form

### 7.2 Contact Flow
1. User clicks WhatsApp floating button
2. Opens WhatsApp with pre-filled message
3. User sends inquiry about specific favor type
4. Ateliê responds with quote/options

### 7.3 Portfolio Flow
1. User browses gallery by category (Meninos/Meninas)
2. Clicks on item for close-up
3. Sees description/customization options
4. Initiates contact for purchase/commission

---

## 8. Technical Specifications

### 8.1 Page Structure
```
index.html
/about.html
/portifolio.html
/servicos.html
/contato.html
/highlights/(categories)
```

### 8.2 Key Components
- Hero carousel/hero banner
- Grid gallery with filter
- Service cards (3-4 columns)
- Testimonials carousel
- Floating CTA/WhastApp button
- Newsletter sign-up (optional)

### 8.3 CSS/Design System
- CSS variables for colors typography
- Component library (buttons, cards, modals)
- Responsive breakpoints: 320px, 768px, 1024px, 1440px
- Dark/light mode consideration (likely light based on Instagram)

### 8.4 JavaScript Interactions
- Mobile menu/hamburger
- Gallery filter/masonry
- Modal/image lightbox
- WhatsApp form handling
- Scroll animations (intersection observer)

---

## 9. Project Phases & Timeline

### Phase 1: Discovery & Design (2 weeks)
- Visual identity deep dive
- Wireframing all pages
- Design system creation
- Figma/design mockups approval

### Phase 2: Development (3-4 weeks)
- Frontend development
- CMS integration (if applicable)
- WhatsApp/contact form setup
- Responsiveness implementation
- SEO setup

### Phase 3: Content Population (1 week)
- Photo selection and optimization
- Copywriting from Instagram data
- Highlight/category mapping
- Testing across devices

### Phase 4: Launch & Handover (1 week)
- Final testing
- Deployment
- Training on content updates
- Launch marketing coordination

### Phase 5: Post-Launch (2 weeks)
- Monitoring and bug fixes
- Analytics setup
- First content updates based on feedback

---

## 10. Budget & Resources

### 10.1 Estimated Investment
- Design & UX Research: ~R$ 2.000-3.000
- Frontend Development: ~R$ 3.000-5.000
- CMS/Backend (optional): ~R$ 1.000-2.000
- Content Creation/Photography: ~R$ 1.000-2.000
- Total Estimated: ~R$ 7.000-12.000

### 10.2 Required Resources
- Project Manager/Lead Developer
- Designer (UI/UX)
- Content Strategist
- Photographer (if new photos needed)
- Client side: Ateliê Espaço Criativo team for approvals and content

---

## 11. Risks & Mitigations

| Risk | Mitigation |
|------|------------|
| Instagram visual identity not translated well to website | Comprehensive design system based on Instagram analysis; multiple design rounds |
| Low conversion from website to WhatsApp | Prominent CTA placement, pre-filled message, clear value proposition |
| Content updates difficult for client | Simple CMS or template system; training provided |
| Mobile performance issues | Mobile-first development, image optimization, testing on slow networks |
| LGPD compliance for contact forms | Privacy policy integration, consent checkboxes, data minimization |

---

## 12. Success Metrics Post-Launch

- **Launch Week**: 50+ visitors, 10+ WhatsApp contacts
- **Month 1**: 200+ visitors, 30% return rate, 5% conversion to contact
- **Month 3**: 500+ visitors, improved SEO rankings for "lembrancinhas personalizadas [city]"

---

## 13. Additional Recommendations

1. **Maintain Instagram Sync**: Website should feel like an extension of Instagram, not a separate entity
2. **Leverage Social Proof**: Display feedback/testimonials prominently
3. **Enable Easy Ordering**: Make WhatsApp contact the primary conversion path
4. **Show Process**: "Bastidores" content humanizes the brand and builds trust
5. **Category Navigation**: Clear filtering for Meninos/Meninas helps targeted customers find relevant work
6. **Mobile Optimization**: Critical - majority of audience comes from Instagram mobile

---

## Appendix A: Instagram Profile Summary

- **Handle**: @atelieespacocriativo__
- **Followers**: 12.4K
- **Following**: 979
- **Category**: Lembrancinhas Personalizadas
- **Bio**: "Lembrancinhas Personalizadas • Transformamos festas em memórias inesquecíveis • 🎈 • 🎉 • 🚚 Enviamos para todo o Brasil • 📲 Faça seu"
- **Contact**: WhatsApp +55 79 99992-1250
- **Highlights (8)**: Envios, Feedbacks, Meninos, Meninas, Batizado, Montando kit, Chá revelação, Bastidores
- **Content Types**: Photos, Carousels, Reels/Clips
- **Themes**: Children's parties, gender reveal, baptism, personalized favors, crafts
- **Shipping**: Brazil-wide