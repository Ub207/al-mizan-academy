# Al-Mizan Academy

**A live admissions website for one-to-one online Quran and Tajweed lessons.** Families can explore courses, meet the instructor, and ask about a free 20-minute trial through WhatsApp. The separate AI assistant answers routine academy questions using a curated knowledge base.

[Visit the live academy](https://mizan-academy.netlify.app/) · [View the UK parent landing page](https://mizan-academy.netlify.app/online-quran-classes-uk/) · [Open the AI assistant](https://al-mizan-academy.streamlit.app/)

## What this project shows

| Visitor need | How the project addresses it |
| --- | --- |
| Understand where a child should start | The UK parent page explains the difference between Qaida, supported Quran reading and Tajweed practice. |
| Take the next step | The site connects families with the academy through WhatsApp. Plans and fees are confirmed by the academy, not quoted by the bot. |
| Ask routine questions | A separately deployed Streamlit assistant retrieves relevant academy information before composing an answer. It sends religious-ruling questions to qualified scholars instead. |

The website is a live portfolio example, not a hosted product for other academies. For a similar site or an inquiry workflow tailored to your academy, [contact Ubaid on LinkedIn](https://www.linkedin.com/in/ubaid-ur-rahman-2bbb59245/).

## Run the website locally

Requirements: Node.js 18 or newer and Python 3. The static build needs no npm dependencies.

```bash
node build_public.js
python -m http.server 8000 --directory dist
```

Open [the homepage](http://localhost:8000/) and the [UK page](http://localhost:8000/online-quran-classes-uk/). On Windows, use `py` instead of `python` if needed. The local static server does not apply Netlify-specific redirects or headers.

Production uses [Netlify](netlify.toml), which builds and publishes only `dist/`. The [build script](build_public.js) copies an explicit list of public pages, metadata and assets. Add new public files to that list, rather than publishing the repository root. The [GitHub Pages mirror](https://ub207.github.io/al-mizan-academy/) is tracked separately.

## Run the assistant locally

```bash
python -m venv .venv
# Activate .venv for your shell, then:
python -m pip install -r requirements.txt
python -m streamlit run app.py
```

Set `GROQ_API_KEY` in your environment or in an untracked `.streamlit/secrets.toml` using the [example](.streamlit/secrets.toml.example). The assistant needs network access for its embedding-model download and Groq API calls. The static website does not need the API key.

[app.py](app.py) builds an in-memory FAISS index from the Q&A entries in [quran_academy_kb.txt](quran_academy_kb.txt). At runtime it retrieves relevant passages using MiniLM embeddings and sends context to the Groq-hosted model. Retrieval helps ground replies but does not guarantee accuracy. Confirm schedules, fees and enrollment with the academy.

When editing course information, keep the website, knowledge base and the course catalogue in `app.py` consistent. Keep the `Q:`/`A:` structure and restart or clear Streamlit's cache after edits.

## Check a change before release

- Run `node build_public.js`, then check that the homepage, UK page and referenced local assets load from `dist/`.
- Open the trial links without sending a message; confirm they point to the academy's WhatsApp number. Check the mobile layout and video controls.
- After deployment, check `/robots.txt`, `/sitemap.xml` and the canonical page URLs on Netlify.
- For assistant changes, test a course question, a pricing question and a request for a religious ruling. Use fictional inputs; do not enter student records, family contact details or credentials.

Built by [Ubaid ur Rahman](https://github.com/Ub207) for Al-Mizan Academy.
