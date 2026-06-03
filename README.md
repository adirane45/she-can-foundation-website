# She Can Foundation Website

A simple, responsive static website created as an internship task for **She Can Foundation**. The goal of this project is to present a warm, welcoming NGO landing experience that highlights women’s empowerment, community support, and volunteer participation using only **HTML, CSS, and JavaScript**.

This project is intentionally beginner-friendly, but it still follows clean structure and reusable patterns so it can grow into a larger site later.

## Description

This website was built as part of an internship assignment for a nonprofit organization focused on empowering women and students. It includes a home page, about page, contact page, shared layout components, smooth navigation, a volunteer modal, and responsive design for mobile and desktop users.

The overall design uses a friendly coral, teal, and cream palette to feel hopeful, supportive, and professional.

## Technologies Used

- HTML
- CSS
- JavaScript

## How to Run the Project

Because the pages load shared header and footer snippets with `fetch`, the site must be run on a local server instead of opening the files directly from disk.

### Option 1: Node.js

From the project folder, run:

```powershell
npx http-server . -p 8080 -c-1
```

Then open:

```text
http://localhost:8080
```

### Option 2: Python

If Python is installed, run:

```powershell
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

### Option 3: VS Code Live Server

1. Open the project folder in VS Code.
2. Right-click `index.html`.
3. Select **Open with Live Server**.

## Project Structure

```text
She Can Foundation/
├── index.html
├── about.html
├── contact.html
├── styles.css
├── script.js
├── tests.js
└── components/
    ├── header.html
    └── footer.html
```

## Features

- Home page with a clear hero section and call to action
- About page with mission-focused content
- Contact page with contact details and a message form
- Shared header and footer loaded dynamically with JavaScript
- Volunteer / Join Us modal with email input and submit button
- Smooth scrolling and simple navigation behavior
- Responsive layout for mobile, tablet, and desktop screens
- Subtle fade-in animations on scroll using Intersection Observer
- Social media icons in the footer
- Accessible semantic HTML structure
- Basic SEO-friendly meta tags

## Screenshots

_Add screenshots here later once the final design is ready._

## Credits / Acknowledgement

- Built for the **She Can Foundation** internship task
- Design and content direction inspired by the mission of empowering women and students
- External image on the home page uses an Unsplash placeholder
- Footer icons are embedded inline as SVG

## Testing

A simple browser-side test helper is included in `tests.js` for quick checks in the console.

Run it after loading the site in the browser:

```javascript
SheCanTests.runAllTests()
```

It checks for required sections, tests the volunteer modal, and runs a basic Axe accessibility audit.

## License

This project is licensed under the [MIT License](LICENSE) if you add a license file later.

---

Thank you for supporting work that helps women and students grow with confidence, opportunity, and dignity.
