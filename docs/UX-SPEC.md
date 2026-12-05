# UX Specification
# New Year 2027 Experience

**Version:** 1.0  
**Status:** Initial UX Baseline  
**Design Direction:** Festive, Colorful, Interactive  
**Primary Platform:** Responsive Web Application

## 1. UX Vision

Create an enjoyable and memorable digital celebration experience that allows visitors to participate in welcoming 2027.

The experience must remain accessible to guests without requiring registration.

### UX Principles

1. Excitement: create an engaging and festive visual experience.
2. Simplicity: make important actions easy to discover.
3. Interaction: allow visitors to actively participate.
4. Inclusivity: support different devices and accessibility preferences.
5. Continuity: provide meaningful experiences before, during, and after midnight.

## 2. Design Direction

### Visual Style

- Festive and colorful.
- Dark backgrounds with vibrant accent colors.
- Gradient-based highlights.
- Rounded cards and soft shadows.
- Animated decorative elements.
- Clear typography and visual hierarchy.

### Color Direction

| Purpose | Suggested Color |
|---|---|
| Main Background | Deep Navy |
| Secondary Background | Dark Purple |
| Primary Accent | Violet |
| Secondary Accent | Pink |
| Highlight | Cyan |
| Celebration | Gold |
| Success | Green |
| Warning | Orange |

Final color tokens will be defined in DESIGN-SYS.md.

## 3. Navigation Structure

### Main Navigation

- Home
- Fireworks
- Wishes
- Resolutions
- Greeting Cards
- World Clock

### Account Navigation

Guest:
- Login
- Register

Registered User:
- My Profile
- My Resolutions
- My Wishes
- Logout

Admin:
- Admin Dashboard
- User Management
- Wish Moderation
- Content Management

Navigation must adapt to mobile screens.

## 4. Page Specifications

### 4.1 Home Page

Purpose:
Introduce the platform and immediately communicate the countdown experience.

Components:
- Responsive navbar.
- Hero headline.
- Short product introduction.
- Countdown timer.
- Primary call-to-action.
- Secondary call-to-action.
- Fireworks preview.
- Wishing Wall preview.
- Feature highlights.
- Footer.

Primary CTA:
"Explore Fireworks"

Secondary CTA:
"Share Your Wish"

Acceptance Criteria:
- Countdown is visible without excessive scrolling.
- Main navigation works on desktop and mobile.
- CTA buttons navigate to their intended pages.
- Layout does not produce horizontal overflow on mobile.

### 4.2 Fireworks Page

Purpose:
Provide an interactive fireworks simulator.

Components:
- Full-screen or large Canvas area.
- Fireworks control panel.
- Launch button.
- Automatic mode toggle.
- Color selection.
- Intensity setting.
- Sound control.
- Exit or navigation control.

Interactions:
- Click or tap the canvas to launch fireworks.
- Users can trigger fireworks manually.
- Users can activate automatic fireworks.
- Users can change visual intensity.
- Users can disable animation.

Acceptance Criteria:
- Mouse and touch interaction work.
- Canvas adapts to viewport dimensions.
- Animation remains independent of backend availability.
- Reduced-motion preferences are respected.

### 4.3 Wishing Wall

Purpose:
Enable users to share their hopes and wishes for 2027.

Components:
- Page heading.
- Introduction.
- Wish submission form.
- Public wish cards.
- Search or category filtering.
- Pagination or incremental loading.

Interactions:
- Guests can read approved wishes.
- Registered users can submit wishes.
- Users can manage their own wishes.
- Admin-approved wishes become publicly visible.
- New approved wishes can appear through Reverb.

Wish Card Information:
- Display name or approved public alias.
- Wish message.
- Publication date.
- Optional category.

Acceptance Criteria:
- Pending messages are never publicly displayed.
- Message content is validated.
- Public content is escaped before rendering.
- Rejected content cannot be published through ordinary user actions.

### 4.4 New Year Resolutions

Purpose:
Provide a private space for users to organize their 2027 goals.

Components:
- Resolution overview.
- Add resolution form.
- Resolution cards.
- Completion indicator.
- Edit and delete actions.

Interactions:
- Create resolution.
- Update resolution.
- Delete resolution.
- Mark resolution as completed.
- Change visibility when sharing is supported.

Acceptance Criteria:
- Users can only manage their own resolutions.
- Resolutions are private by default.
- Completion state is saved persistently.

### 4.5 Greeting Card Generator

Purpose:
Allow visitors to create personalized New Year greeting cards.

Components:
- Template gallery.
- Customization panel.
- Name input.
- Message input.
- Live preview.
- Download action.
- Share action.

Interactions:
- Select template.
- Customize text.
- Preview result.
- Download image.

Acceptance Criteria:
- Guest users can create cards without registering.
- Text remains readable in the generated image.
- Downloaded output maintains the selected design.
- Sharing uses supported browser sharing capabilities with a fallback.

### 4.6 World Clock

Purpose:
Show how the New Year celebration progresses across different time zones.

Components:
- City selection.
- Local time.
- Timezone information.
- New Year status.

Acceptance Criteria:
- Time is calculated using recognized timezone identifiers.
- Different cities display correct local times.
- The page does not confuse local time with the primary countdown target.

### 4.7 Authentication Pages

Purpose:
Provide optional user registration and login.

Components:
- Login form.
- Registration form.
- Password visibility control.
- Validation feedback.
- Navigation back to Home.

Acceptance Criteria:
- Authentication errors are understandable.
- Passwords are handled securely.
- Guest browsing remains available.
- Users return to their intended destination after authentication where appropriate.

### 4.8 User Profile

Purpose:
Allow registered users to manage their account.

Components:
- Profile information.
- Display name.
- Email.
- Account settings.
- Logout.

Acceptance Criteria:
- Users can only modify their own profile.
- Sensitive account information is not exposed publicly.

### 4.9 Admin Dashboard

Purpose:
Provide tools to manage platform activity and content.

Components:
- Dashboard summary.
- User statistics.
- Pending wishes.
- Published wishes.
- Moderation history.
- Template management.

Interactions:
- Approve wishes.
- Reject wishes.
- Remove inappropriate content.
- Manage users.
- Manage greeting card templates.

Acceptance Criteria:
- Only authorized administrators can access the dashboard.
- Moderation actions are logged.
- Administrative actions require appropriate authorization.

## 5. User Experience Flows

### Guest Flow

1. Open Home.
2. View countdown.
3. Explore Fireworks.
4. Read Wishing Wall.
5. Create Greeting Card.
6. Participate in Midnight Celebration.

### Registered User Flow

1. Register or login.
2. Manage profile.
3. Submit a wish.
4. Create resolutions.
5. Participate in celebration.
6. Generate a greeting card.

### Admin Flow

1. Login.
2. Open Admin Dashboard.
3. Review pending wishes.
4. Approve or reject content.
5. Monitor platform activity.

## 6. Countdown Experience

Target timestamp:
2027-01-01 00:00:00 Asia/Jakarta.

### Countdown States

- Upcoming: normal countdown.
- Approaching: enhanced visual emphasis during the final 10 seconds.
- Celebrating: midnight celebration mode.
- Completed: post-midnight celebration interface.

### Interaction Requirements

- Display days, hours, minutes, and seconds.
- Synchronize against server time.
- Avoid negative countdown values.
- Handle inactive browser tabs.
- Handle late visitors who open the page after midnight.
- Keep the target instant consistent across timezones.

## 7. Midnight Celebration Experience

When the target time is reached:

1. Countdown reaches zero.
2. Countdown display transitions into celebration mode.
3. Happy New Year 2027 appears.
4. Automatic fireworks begin.
5. Optional celebration audio becomes available.
6. Interactive fireworks remain available.
7. Users can continue exploring other features.

Audio must respect browser autoplay restrictions.

The celebration must remain functional even when audio or broadcasting is unavailable.

## 8. Responsive Design

### Desktop
- Wide hero layout.
- Large countdown.
- Full fireworks experience.
- Multi-column content sections.

### Tablet
- Adaptive content grid.
- Reduced spacing.
- Touch-friendly controls.

### Mobile
- Single-column layout.
- Compact navigation.
- Large readable countdown.
- Touch-friendly fireworks controls.
- Simplified forms and cards.

Supported viewport targets:
- 360px mobile.
- 390px mobile.
- 768px tablet.
- 1024px laptop.
- 1440px desktop.

These are test targets, not hard layout breakpoints.

## 9. Accessibility

- Maintain readable text contrast.
- Provide labels for interactive controls.
- Support keyboard navigation.
- Provide visible focus states.
- Respect prefers-reduced-motion.
- Avoid communicating important information using color alone.
- Allow users to disable animations.
- Provide audio controls and avoid forced autoplay.
- Use semantic HTML elements.

## 10. UI States

All interactive features should account for:

- Default state.
- Loading state.
- Success state.
- Validation error state.
- Empty state.
- Network error state.
- Unauthorized state.
- Disabled state.

Examples:

Wishing Wall:
- Empty: no approved wishes available.
- Loading: wishes are being retrieved.
- Error: wishes cannot currently be loaded.
- Success: wish submitted and waiting for moderation.

Authentication:
- Loading: form submission in progress.
- Error: invalid credentials or validation failure.
- Success: authenticated successfully.

## 11. UX Performance

- Minimize unnecessary animations.
- Use requestAnimationFrame for Canvas rendering.
- Limit active particle counts.
- Avoid blocking the main thread.
- Lazy-load non-critical content.
- Provide a fallback when real-time connections fail.
- Optimize images and frontend assets.

## 12. UX Acceptance Criteria

The UX baseline is accepted when:

1. Users understand the platform purpose immediately.
2. Countdown is the primary focus of the Home page.
3. Guests can use the core celebration features without an account.
4. Fireworks work with mouse and touch.
5. Users can control animation and audio.
6. Wishing Wall has clear submission and moderation states.
7. Resolutions are private by default.
8. Greeting cards can be generated and downloaded.
9. All main pages work on mobile and desktop.
10. Accessibility preferences are respected.
11. Midnight mode works for both existing visitors and late visitors.
12. Navigation and feedback remain consistent throughout the platform.

---

**Document Status:** Initial UX Baseline  
**Next Document:** DESIGN-SYS.md  
**Next Implementation Stage:** UI Foundation and Core Experience.