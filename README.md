# NFC Digital Business Card Workshop

Welcome to the Women in Data Science NFC Workshop!

In this workshop, you'll build your own **digital business card** using HTML, CSS, and JavaScript. Once your website is published, you can program your NFC card to open your digital business card with a simple tap.

The goal is to create a professional, personalized networking tool that you can use at career fairs, conferences, hackathons, interviews, and other professional events.

## Project Overview

Your digital business card will include:

- Your name and professional title
- Your major, degree, or area of study
- A short professional introduction
- Links to your professional profiles
- Your portfolio and resume
- Your professional email address

## Project Structure

Create the following files:

```text
nfc-business-card/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

| File | Purpose |
|---|---|
| `index.html` | Website structure and content |
| `style.css` | Website appearance and styling |
| `script.js` | Interactive functionality |
| `README.md` | Project documentation |

---

# Part 1: Customize Your Digital Business Card

## 1. HTML: index.html

HTML controls the content and structure of your website.

Open `index.html` and customize the following:

- **Your Name:** Replace the placeholder with your full name.
- **Major / Professional Title:** Add your major, degree, or career title.
- **Bio:** Write 2–3 sentences introducing yourself.
- **LinkedIn:** Add your LinkedIn profile URL.
- **GitHub:** Add your GitHub profile URL.
- **Portfolio:** Add your personal website.
- **Email:** Add your professional email address.
- **Resume:** Add a publicly accessible resume link.

You can remove any links you don't need or add additional professional links.

## 2. CSS: style.css

CSS controls how your digital business card looks.

You can customize:

| Element | CSS property |
|---|---|
| Page background | `background` |
| Text color | `color` |
| Font | `font-family` |
| Font size | `font-size` |
| Button color | `background` |
| Button shape | `border-radius` |
| Card spacing | `padding` |
| Card width | `max-width` |

**Experiment with your design!**

Try different color palettes, fonts, button styles, and backgrounds while keeping your design professional and easy to navigate.

## 3. JavaScript: script.js

JavaScript adds functionality to your website.

The starter code includes:
- Selecting professional links.
- Tracking when someone clicks a link.
- Displaying a welcome message in the browser console.

You can experiment with additional functionality, but the starter version is enough for your NFC business card.

---

# Part 2: Publish Your Website with GitHub Pages

Your website must be publicly accessible before you can connect it to your NFC card.

We will use GitHub Pages, a free static website hosting service.

### Step 1: Create a GitHub repository

1. Sign in to [GitHub](https://github.com/).
2. Select **New Repository**.
3. Name your repository `nfc-business-card`.
4. Set the repository to Public.
5. Create the repository.

### Step 2: Upload your files

Upload the following files:
- `index.html`
- `style.css`
- `script.js`

Make sure all three files are in the root of your repository.

### Step 3: Enable GitHub Pages

1. Open your repository.
2. Select **Settings**.
3. Navigate to **Pages**.
4. Under Build and deployment, select **Deploy from a branch**.
5. Select the `main` branch.
6. Select the `/ (root)` folder.
7. Click **Save**.

### Step 4: Access your website

GitHub will generate a public URL for your website.

Your URL should look similar to:

`https://YOUR-USERNAME.github.io/nfc-business-card/`

It may take a few minutes for your website to become available.

Open the URL and make sure everything works before moving on.

Official documentation: [GitHub Pages](https://pages.github.com/)

---

# Part 3: Program Your NFC Card

Now that your website is live, you can connect it to your NFC card!

### What You'll Need

- Your programmed NFC card
- A smartphone with NFC capabilities
- The published URL of your website
- The NFC Tools mobile application

Download: [NFC Tools](https://www.wakdev.com/en/apps/nfc-tools.html)

### Step-by-Step Instructions

1. Open the NFC Tools application.
2. Select the **Write** tab.
3. Select **Add a record**.
4. Choose **URL / URI**.
5. Paste your published GitHub Pages URL.
6. Select **OK**.
7. Select **Write**.
8. Hold your NFC card against the NFC reading area of your phone.
9. Wait for the successful write confirmation.

Your NFC card should now open your digital business card when tapped against a compatible smartphone!

---

# Part 4: Test Your NFC Card

Before considering your project complete, test everything.

- [ ] Does your NFC card open the correct website?
- [ ] Does your name and professional information display correctly?
- [ ] Do all your links work?
- [ ] Does your website display properly on mobile?
- [ ] Can someone access your website without signing into GitHub?
- [ ] Does your NFC card work on another phone?

---

# Helpful Resources

| Resource | Link |
|---|---|
| GitHub | https://github.com/ |
| GitHub Pages | https://pages.github.com/ |
| HTML Documentation | https://developer.mozilla.org/en-US/docs/Web/HTML |
| CSS Documentation | https://developer.mozilla.org/en-US/docs/Web/CSS |
| JavaScript Documentation | https://developer.mozilla.org/en-US/docs/Web/JavaScript |
| NFC Tools | https://www.wakdev.com/en/apps/nfc-tools.html |

## Important Reminders

- Your GitHub repository must be public for this workshop's GitHub Pages setup.
- Your website URL, not your source code, is what gets stored on the NFC card.
- Never include passwords, sensitive personal information, or private account details on your public website.
- Your NFC card can generally be rewritten if you want to change the website it opens later.
- If you update your website files but keep the same URL, your NFC card does not need to be reprogrammed.

---

## Final Thoughts

Your digital business card is more than just a coding exercise. It's a professional networking tool that you can continue building as you grow academically and professionally.

Customize it, make it yours, and start connecting!

**Happy building!**

*Women in Data Science | University of Kentucky*
