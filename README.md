# NFC Digital Business Card Workshop

Welcome to the Women in Data Science NFC Workshop!

In this workshop, you'll build your own **digital business card** using HTML, CSS, and JavaScript. You'll start with the Women in Data Science starter project, customize it in GitHub Codespaces, publish it with GitHub Pages, and program your NFC card to open your website with a tap.

The goal is to create a professional, personalized networking tool you can use at career fairs, conferences, hackathons, interviews, and other professional events.

---

# Start Here: Make Your Own Copy

First, create your own copy of the workshop starter project. This keeps your changes separate from the original Women in Data Science repository.

[![Fork this repository](https://img.shields.io/badge/Fork%20this%20repository-Create%20your%20own%20copy-2ea44f?style=for-the-badge&logo=github)](https://github.com/davislayla350/TapIntoNFC-WiDS-UK/fork)

1. Sign in to [GitHub](https://github.com/).
2. Click the **Fork this repository** button above.
3. Keep the repository name as `TapIntoNFC-WiDS-UK` or choose a different name.
4. Make sure the fork is created under your own GitHub account.
5. Click **Create fork**.

You should now have your own copy at:

`https://github.com/YOUR-USERNAME/TapIntoNFC-WiDS-UK`

**Important:** Complete the rest of the workshop in your own fork, not in the original Women in Data Science repository.

---

# Part 1: Open Your Project in GitHub Codespaces

GitHub Codespaces gives you a VS Code-style development environment right in your browser. You do not need to install a code editor on your computer.

### Step 1: Create Your Codespace

1. Open your newly forked repository.
2. Click the green **Code** button.
3. Select the **Codespaces** tab.
4. Click **Create codespace on main**.
5. Wait for the editor to finish loading.

Your project files should appear in the Explorer panel on the left.

### Step 2: Find Your Project Files

Your repository contains:

```text
TapIntoNFC-WiDS-UK/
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

### Step 3: Preview Your Website

You can run a small local web server inside Codespaces to preview your business card.

1. In Codespaces, open **Terminal → New Terminal**.
2. Run this command:

```bash
python -m http.server 8000
```

3. Open the **Ports** tab in the bottom panel.
4. Find port **8000**.
5. Click **Open in Browser** (or the globe icon) to view your website.

Keep the terminal running while you preview the site. After editing and saving your files, refresh the browser to see your changes.

If port 8000 does not appear automatically, use **Forward a Port** in the Ports tab and enter `8000`.

---

# Part 2: Customize Your Digital Business Card

## 1. HTML: `index.html`

HTML controls the content and structure of your website.

Open `index.html` and customize:

- **Your Name:** Replace the placeholder with your name.
- **Major / Professional Title:** Add your major, degree, or career title.
- **Bio:** Write 2–3 sentences introducing yourself.
- **LinkedIn:** Add your LinkedIn profile URL.
- **GitHub:** Add your GitHub profile URL.
- **Portfolio:** Add your personal website.
- **Email:** Add a professional email address.
- **Resume:** Add a publicly accessible resume link.

You can remove links you don't need or add additional professional links.

## 2. CSS: `style.css`

CSS controls how your digital business card looks.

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

Experiment with color palettes, fonts, button styles, and backgrounds while keeping your design professional and easy to navigate.

## 3. JavaScript: `script.js`

JavaScript adds functionality to your website.

The starter code includes:
- Selecting professional links.
- Tracking when someone clicks a link.
- Displaying a welcome message in the browser console.

You can experiment with additional functionality, but the starter version is enough for your NFC business card.

**Remember to save your changes** with `Ctrl + S`.

---

# Part 3: Publish Your Website with GitHub Pages

Codespaces lets you edit and preview your project. GitHub Pages publishes it online so anyone can visit it.

### Step 1: Save Your Changes to GitHub

1. In Codespaces, open the **Source Control** panel on the left.
2. Review the files you changed.
3. Enter a commit message, such as `Customize my digital business card`.
4. Click **Commit**.
5. If prompted, confirm that you want to stage and commit your changes.
6. Click **Sync Changes** or **Push** to send your changes to your GitHub repository.

You can also use the Source Control panel to review changes before committing.

### Step 2: Enable GitHub Pages

1. Open your fork on GitHub.
2. Select **Settings**.
3. Navigate to **Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select the `main` branch.
6. Select the `/(root)` folder.
7. Click **Save**.

### Step 3: Access Your Website

GitHub will publish your website at an address similar to:

```text
https://YOUR-USERNAME.github.io/TapIntoNFC-WiDS-UK/
```

If you changed your repository name, replace `TapIntoNFC-WiDS-UK` in the URL with your repository's name.

It may take a few minutes for the first deployment to finish. Return to **Settings → Pages** to find the published URL, then open it and make sure everything works.

Official documentation: [GitHub Pages](https://pages.github.com/)

---

# Part 4: Program Your NFC Card

Now that your website is live, you can connect it to your NFC card!

### What You'll Need

- Your NFC card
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

# Part 5: Test Your NFC Card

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
| GitHub Codespaces | https://github.com/features/codespaces |
| GitHub Pages | https://pages.github.com/ |
| HTML Documentation | https://developer.mozilla.org/en-US/docs/Web/HTML |
| CSS Documentation | https://developer.mozilla.org/en-US/docs/Web/CSS |
| JavaScript Documentation | https://developer.mozilla.org/en-US/docs/Web/JavaScript |
| NFC Tools | https://www.wakdev.com/en/apps/nfc-tools.html |

## Important Reminders

- Work in your own fork, not the original workshop repository.
- Your GitHub repository must be public for this workshop's GitHub Pages setup.
- Your website URL, not your source code, is what gets stored on the NFC card.
- Never include passwords, sensitive personal information, or private account details on your public website.
- Your NFC card can generally be rewritten if you want to change the website it opens later.
- If you update your website files but keep the same URL, your NFC card does not need to be reprogrammed.
- Codespaces usage is subject to GitHub account quotas and usage limits. Stop or delete your Codespace when you are finished to avoid using additional compute time.

---

## Final Thoughts

Your digital business card is more than just a coding exercise. It's a professional networking tool you can continue building as you grow academically and professionally.

Customize it, make it yours, and start connecting!

**Happy building!**

*Women in Data Science | University of Kentucky*
