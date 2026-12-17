# Click Motors Homepage Promotion

This is my skills test for the Junior Front-End Web Developer placement at Click Dealer.

It's a promotion for the Click Motors homepage with three items: **Used cars, Finance and Part-exchange**, built with HTML, LESS and a bit of JavaScript.

## Viewing It

**[View the live website](https://aoyousufi.github.io/clickdealer-skills-test/)**

Or clone the repo and open `index.html` in a browser. The compiled CSS is already in the repo, so you don't need to build anything to see it.

```bash
git clone https://github.com/AOYousufi/clickdealer-skills-test.git
cd clickdealer-skills-test
open index.html
```

If you want to change the styles, install the dependencies and recompile the LESS:

```bash
npm install
npm run build:css
```

This turns `less/main.less` into `css/main.css`. I only edit the LESS files, because the CSS gets overwritten every time it's built.

## Project Structure

| File / Folder | Description |
|---|---|
| `index.html` | The page |
| `less/main.less` | Mobile-first styles, followed by tablet and desktop |
| `less/variables.less` | Colours, fonts and breakpoints |
| `less/mixins.less` | The `.row()` mixin for the desktop grid |
| `css/main.css` | Compiled CSS (don't edit this one) |
| `js/script.js` | Show/hide button for the middle card |
| `images/` | The three photos as WebP |
| `Design/` | My wireframe sketch and mock-ups |

## Design

I started with a hand-drawn wireframe, then made the mock-ups in Figma.

- [Hand-drawn wireframe](Design/wireframe-sketch.png)
- [Desktop mock-up](Design/mockup-desktop.png)
- [Tablet mock-up](Design/mockup-tablet.png)
- [Mobile mock-up](Design/mockup-phone.png)
- [Figma design file](https://www.figma.com/design/jUdSRq2mSnE85A4ycsDWDM/Click-Motors-%E2%80%93-Homepage-Promotion-Mock-ups?node-id=0-1&t=upqRXSebTdA4vkFr-1)

I wanted it to feel like a car dealer rather than a generic website, so each card heading looks like a UK number plate, with the icon in the blue band on the left. The font is Barlow, which takes inspiration from public signage and number plates.

## How I Built It

### HTML

I used BEM for the class names (for example, `promo__card`), and semantic tags like `section` and `article`.

The card buttons are links because they'd take you to another page, but the show/hide control is a real button because it does something on the page itself.

### LESS and Layout

All the colours, fonts and breakpoints are LESS variables in `variables.less`.

The desktop layout uses a `.row()` mixin, and the cards use Flexbox, so they come out the same width and height.

Each card's content is a flex column with `margin-top: auto` on the button, which keeps the buttons lined up even when the text lengths are different.

### Responsive Design

I built it mobile first.

| Layout | Breakpoint |
|---|---|
| Mobile | Below 600px |
| Tablet | 600px to 1023px |
| Desktop | 1024px and above |

I picked those because that's roughly where the layout stops fitting, rather than going by specific devices.

### Performance and Accessibility

- Converted the photos to WebP at 800px wide, which brought them down to 31 to 51 KB each.
- Added `width` and `height` to the images so the page doesn't jump while they load.
- Only loaded the three font weights I actually use.
- Wrote alt text that describes what's in each photo.
- Hid decorative icons from screen readers with `aria-hidden`, since the heading already says what they mean.
- Checked the colour contrast (the lowest is 6.6:1, and the minimum for normal text is 4.5:1).
- Added hover states and visible focus rings for keyboard users.

### JavaScript Bonus

The middle card is stored in a variable and logged to the console.

There's a button that hides and shows it, and the button text and `aria-expanded` change to match whether the card is showing.

## Testing

I tested it in Chrome and Safari on my Mac at the following screen sizes:

| Device | Width |
|---|---:|
| Mobile | 390px |
| Tablet | 768px |
| Desktop | 1440px |

I also resized the window between these sizes and tabbed through the page with the keyboard.

Both the HTML and compiled CSS pass W3C validation with no errors

## Anything Not Finished

The promotion, JavaScript bonus and extra credit are implemented. The promotional images and link destinations are placeholders for the fictional dealership.

## Use of AI

I used Figma AI to generate the promotional images and Claude to help me learn LESS, particularly variables, mixins and how LESS compiles into CSS.

## Credits

- [Lucide](https://lucide.dev/) — Icons (ISC licence)
- [Barlow](https://fonts.google.com/specimen/Barlow) — Font (SIL Open Font Licence)

## My Reply to Sarah

Hi Sarah,

Your new homepage promotion is ready. Used cars, Finance and Part-exchange each have their own photo, icon, short description and button, and it works on phones, tablets and computers.

The photos and links are placeholders for now, so feel free to send over some photos of your own forecourt and let me know which pages you'd like the buttons to link to.
