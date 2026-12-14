# legacy-frontend-migration-agents

AI agent pipeline that migrates a server-rendered Django frontend to Astro, one page type at a time, with automated visual and SEO regression checks.

Work in progress: demo expected by end of February 2027.

## Test site

The legacy site is [wagtail/bakerydemo](https://github.com/wagtail/bakerydemo) (BSD-3-Clause), kept outside this repository:

```bash
git clone https://github.com/wagtail/bakerydemo.git
cd bakerydemo
docker compose up --build -d
docker compose exec app /venv/bin/python manage.py migrate
docker compose exec app /venv/bin/python manage.py load_initial_data
```

The site runs at http://localhost:8000.
