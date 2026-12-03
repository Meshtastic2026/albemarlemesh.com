# albemarlemesh.com

Source for [albemarlemesh.com](https://albemarlemesh.com), the website for Albemarle Mesh: a community project building a Meshtastic backbone in Albemarle County for emergency communication.

Built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com).

## Local Development

Requires [Node.js](https://nodejs.org) 18.17.1 or later.

```sh
git clone https://github.com/albemarlemesh/albemarlemesh.com.git
cd albemarlemesh.com
npm install
npm run dev
```

The dev server runs at `http://localhost:4321` and reloads as you edit.

| Command           | Action                                  |
| :---------------- | :-------------------------------------- |
| `npm install`     | Install dependencies                    |
| `npm run dev`     | Start the local dev server              |
| `npm run build`   | Build the production site to `./dist/`  |
| `npm run preview` | Preview the production build locally    |

## Project Structure

```text
/
├── public/            # Static assets (images, favicon), served as-is
└── src/
    ├── components/    # Reusable Astro components
    ├── layouts/       # Page layouts
    ├── pages/         # Each .astro or .md file becomes a route
    └── styles/        # Global CSS
```

## Submitting a Pull Request

Contributions are welcome, from typo fixes to new pages.

1. **Fork** this repository on GitHub, then clone your fork:
   ```sh
   git clone https://github.com/<your-username>/albemarlemesh.com.git
   cd albemarlemesh.com
   ```
2. **Create a branch** with a short, descriptive name:
   ```sh
   git checkout -b fix-contact-link
   ```
3. **Make your changes.** Run `npm run dev` to preview them in your browser.
4. **Check the build** before you commit:
   ```sh
   npm run build
   ```
5. **Commit** with a clear message describing what changed:
   ```sh
   git commit -am "Fix broken contact link on homepage"
   ```
6. **Push** the branch to your fork:
   ```sh
   git push origin fix-contact-link
   ```
7. **Open a pull request** against `main` on [albemarlemesh/albemarlemesh.com](https://github.com/albemarlemesh/albemarlemesh.com/pulls). In the description, explain what you changed and why.
8. **Add screenshots for visual changes.** If your pull request changes how any page looks, it must include before and after screenshots. Pull requests with visual changes but no screenshots won't be reviewed until screenshots are added.

A maintainer will review your pull request and may ask for changes before merging.

### Tips

- Keep each pull request focused on one change.
- For larger changes, such as a new page or a redesign, open an issue or ask on [Discord](https://discord.gg/7etcWxwatE) first.
- Small text edits can be made directly on GitHub: open the file, click the pencil icon, and GitHub will create the fork and pull request for you.

## Get in Touch

Join the [Discord server](https://discord.gg/7etcWxwatE) or email [contact@albemarlemesh.com](mailto:contact@albemarlemesh.com).
