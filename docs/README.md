# 陳依品個人學術網站 / Yi-Pin Chen — academic website

Static site (plain HTML/CSS, no build step). Chinese by default; the **EN** button switches to English and the choice is remembered across pages (`?lang=en` also works).

## Pages
- `index.html` 首頁 Home: bio, research interests, education, skills
- `papers.html` 論文發表 Papers: conference presentations, invited lecture, thesis
- `projects.html` 研究計畫 Projects: research assistantships
- `teaching.html` 教學 Teaching: TA roles, talks, teaching-development work
- `contact.html` 聯絡 Contact

The banner, menu and sidebar are repeated on each page, so edit them in all five files.

## Editing
- Every piece of text has a Chinese and an English version side by side: `<span lang="zh-Hant">…</span><span lang="en">…</span>`. Update both.
- Photo: replace `assets/photo.svg` with your own image (e.g. `assets/photo.jpg`) and update the `<img src>` in `index.html`.
- CV: replace `cv/Yi-Pin_Chen_CV.pdf`.

## Publishing on GitHub Pages
Repository **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*, Branch = `main`, folder = `/docs`. The site will appear at `https://<user>.github.io/<repo>/`.
