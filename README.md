Click Motors homepage promotion

This is my skills test for the Junior Front-End Web Developer placement at Click Dealer. It's a promotion for the Click Motors homepage with three items (Used cars, Finance and Part-exchange), built with HTML, LESS and a bit of JavaScript.

Viewing it

Live version:https://aoyousufi.github.io/clickdealer-skills-test/st

Or clone the repo and open index.html in a browser. The compiled CSS is already in the repo, so you don't need to build anything to see it.

bash
git clone https://github.com/AOYousufi/clickdealer-skills-test.git
cd clickdealer-skills-test
open index.html

If you want to change the styles, install the dependencies and recompile the LESS:

bash
npm install
npm run build:css

This turns less/main.less into css/main.css. I only edit the LESS files, because the CSS gets overwritten every time it's built.

Files
index.html          the page
less/main.less      styles, mobile first, then tablet and desktop
less/variables.less colours, fonts and breakpoints
less/mixins.less    the .row() mixin for the desktop grid
css/main.css        compiled CSS (don't edit this one)
js/script.js        show/hide button for the middle card
images/             the three photos as WebP
Design/             my wireframe sketch and the mock-ups
Design

I started with a hand-drawn wireframe (Design/wireframe-sketch.png), then made the mock-ups in Figma. The desktop, tablet and mobile versions are in the Design folder, and the Figma file is here: https://www.figma.com/design/jUdSRq2mSnE85A4ycsDWDM/Click-Motors-%E2%80%93-Homepage-Promotion-Mock-ups?node-id=0-1&t=upqRXSebTdA4vkFr-1

I wanted it to feel like a car dealer rather than a generic website, so each card heading looks like a UK number plate, with the icon in the blue band on the left. The font is Barlow, which was designed using road signs and number plates as a reference.

How I built it

I used BEM for all the class names (for example promo__card), and semantic tags like section and article. The card buttons are links because they'd take you to another page, but the show/hide control is a real button because it does something on the page itself.

All the colours, fonts and breakpoints are LESS variables in variables.less. The desktop layout uses a .row() mixin, and the cards use flexbox, so they come out the same width and height. Each card is a flex column with margin-top: auto on the button, which keeps the buttons lined up even when the text lengths are different.

I built it mobile first. The tablet layout starts at 600px and desktop at 1024px. I picked those because that's roughly where the layout stops fitting, rather than going by specific devices.

Other things I did:

converted the photos to WebP at 800px wide, which brought them down to 31 to 51 KB each
added width and height to the images so the page doesn't jump while they load
only loaded the three font weights I actually use
wrote alt text that describes what's in each photo
hid the icons from screen readers with aria-hidden, since the heading already says what they mean
checked the colour contrast (the lowest is 6.6:1, and the minimum for normal text is 4.5:1)
added a hover state and a visible focus ring for keyboard users

For the JavaScript bonus, the middle card is stored in a variable and logged to the console, and there's a button that hides and shows it. The button text and aria-expanded change to match whether the card is showing.

Testing

I tested it in Chrome and Safari on my Mac, at phone (390px), tablet (768px) and desktop (1440px) sizes, and by resizing the window between them. I also tabbed through it with the keyboard. One thing to know: Safari doesn't tab to links unless "Press Tab to highlight each item on a webpage" is turned on in Settings > Advanced.

The HTML passes the W3C checker with no errors.



Use of AI

I used Figma AI to generate the promotional images and Claude to help me learn LESS, particularly variables, mixins and how LESS compiles into CSS.

Credits

Icons are from Lucide (ISC licence). The font is Barlow from Google Fonts.

My reply to Sarah

Hi Sarah, your new homepage promotion is ready. Used cars, Finance and Part-exchange each have their own photo, icon, short description and button, and it works on phones, tablets and computers. The photos are just placeholders for now, so feel free to send over some of your own forecourt and I'll swap them in, and let me know which pages you'd like the buttons to link to.