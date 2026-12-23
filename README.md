# Om Nagpure | Portfolio

**[Visit the live portfolio ↗](https://omnagpure.omnagpure111.workers.dev/)** · [All projects](https://omnagpure.omnagpure111.workers.dev/#projects) · [Résumé (PDF)](src/assets/resume/Om_Nagpure_Resume.pdf) · [Contact](https://omnagpure.omnagpure111.workers.dev/#contact)

I'm Om Nagpure, an engineering student in Pune, India. I focus on AI and machine learning, from forecasting business trends to building research agents in Python. I'm also learning web development with React so people can try my projects in a browser.

[![Om Nagpure’s portfolio homepage in dark mode with links to projects, résumé, and contact information](docs/screenshots/home.jpg)](https://omnagpure.omnagpure111.workers.dev/)

## Selected work

- **[Vesper](https://omnagpure.omnagpure111.workers.dev/projects/vesper)** — I'm building a tool that turns business spreadsheets into reports. It uses ARIMA to forecast trends and Isolation Forest to flag unusual values. I tested it on 180,000 rows of supply chain data.
- **[Multi-Agent Research Assistant](https://omnagpure.omnagpure111.workers.dev/projects/multi-agent-research-assistant)** — I used LangGraph to coordinate four AI agents that plan research, search the web, write a cited report, and check each claim against its source. The reviewer can send unsupported claims back for revision. [Try it live](https://multi-agent-research-assistant.omnagpure111.workers.dev/).
- **[Prompt-Injection Detector](https://omnagpure.omnagpure111.workers.dev/projects/prompt-injection-detector)** — I fine-tuned multilingual DistilBERT to flag prompt injections. On 116 test prompts, the model achieved an F1 score of 0.957, up from 0.868 for the TF-IDF baseline.

## Explore the portfolio

The homepage lets you filter projects by category and open case studies such as [ResolveDesk](https://omnagpure.omnagpure111.workers.dev/projects/resolvedesk). Select **Immersive** to explore an illustrated version of the portfolio, then select the monitor icon to enter the 3D room.

Swipe, scroll or use the arrow keys to preview a section. Press **Enter** to open the selected section and **Esc** to return home.

Immersive mode starts [the local soundtrack](src/assets/audio/gr0za-background-music-background-637356.mp3) at 5% on your first visit. Drag the vertical slider to adjust it. The speaker button mutes the music or restores the previous level. Your browser remembers both settings. Playback pauses while another track plays in the 3D room or the tab is hidden, and stops when you return to Professional mode.

| Project case study | Immersive view | Interactive 3D room |
| :---: | :---: | :---: |
| [![ResolveDesk case study and incident dashboard](docs/screenshots/project.jpg)](docs/screenshots/project.jpg) | [![Illustrated portrait surrounded by tools for exploring the portfolio](docs/screenshots/immersive.jpg)](docs/screenshots/immersive.jpg) | [![Nighttime desk scene with a virtual desktop and interactive objects](docs/screenshots/room.jpg)](docs/screenshots/room.jpg) |

I built the site with React, Vite, React Router, Tailwind CSS, and Framer Motion. Both views share the same [project data](src/data/projects.js). The [immersive view](src/immersive/Atlas.jsx) loads on demand, and the browser downloads Three.js only when you open the [3D room](src/immersive/viewport.js).

## Run locally

From the repository root, use Node.js 22.12 or later with npm.

```bash
npm ci
npm run dev
```

Open the URL Vite prints in the terminal, usually [localhost:5173](http://localhost:5173/).

To enable the contact form, copy [`.env.example`](.env.example) to `.env`, set `VITE_WEB3FORMS_KEY` to your [Web3Forms](https://web3forms.com/) access key, and restart Vite. Without a key, the send button stays disabled.

| Command | Purpose |
| --- | --- |
| `npm run lint` | Check the code with Oxlint |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Serve the production build locally |

<details>
<summary><strong>Content and deployment guide</strong></summary>

### Update the portfolio

| Content | Where to edit |
| --- | --- |
| Bio, links, experience, education, certifications, and learning | [`src/data/profile.js`](src/data/profile.js) |
| Skills | [`src/data/skills.js`](src/data/skills.js) |
| Projects and case studies | [`src/data/projects.js`](src/data/projects.js) |
| Résumé and portrait | Keep one PDF in `src/assets/resume/` and one image in `src/assets/photo/` |
| Project images | Add files to `src/assets/projects/<slug>/`. The first filename alphabetically becomes the cover. |
| Certificates | Match each image filename to its ID in `profile.js`, for example `src/assets/certificates/intro-tensorflow.png` |
| README screenshots | [`docs/screenshots/`](docs/screenshots/) |

### Deploy to Cloudflare Workers

Set `VITE_WEB3FORMS_KEY` in the build environment if you want to receive messages. Run `npm run build`, then `npx wrangler deploy` from the repository root with your Cloudflare account.

[`wrangler.jsonc`](wrangler.jsonc) configures Cloudflare to serve `dist/` and return `index.html` for routes like `/projects/vesper` so React Router can open them directly.

If you rename the Worker, change `name` in `wrangler.jsonc`. If the public URL changes, update this README, `src/data/profile.js`, `index.html`, `public/robots.txt`, and `public/sitemap.xml`.

</details>
