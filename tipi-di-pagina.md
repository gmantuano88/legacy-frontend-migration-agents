# Tipi di pagina di bakerydemo e ordine di migrazione

Sito di partenza: [wagtail/bakerydemo](https://github.com/wagtail/bakerydemo), clonato il 2026-12-14 (ultimo commit dell'11/12/2026, quindi mantenuto). Gira in locale con Docker su http://localhost:8000.

## Inventario

| Tipo (modello Wagtail) | Equivalente editoriale | Pagine | Esempio | Note |
|---|---|---|---|---|
| BlogPage | articolo | 6 | /blog/wild-yeast/ | StreamField, autori con avatar, tag |
| BlogIndexPage | lista / sezione | 1 | /blog/ | sotto-URL per tag (/blog/tags/&lt;tag&gt;/) |
| HomePage | home | 1 | / | pagina composita con più blocchi in evidenza |
| BreadPage | scheda prodotto | 11 | /breads/anpan/ | campi strutturati (origine, tipo, ingredienti) |
| BreadsIndexPage | lista paginata | 1 | /breads/ | paginazione |
| LocationPage | scheda luogo | 6 | /locations/reykjavik/ | orari di apertura, mappa |
| LocationsIndexPage | lista | 1 | /locations/ | |
| RecipePage | articolo lungo | 3 | /recipes/hot-cross-bun/ | blocchi "passo della ricetta" |
| RecipeIndexPage | lista | 1 | /recipes/ | |
| StandardPage | pagina statica | 2 | /about/, /faq/ | |
| GalleryPage | galleria | 1 | /gallery/ | |
| PersonPage / PeopleIndexPage | autore | 0 pubblicate | | presenti come modelli, nessuna pagina live |
| FormPage | modulo contatti | 1 | /contact-us/ | POST con CSRF |
| Ricerca | ricerca | - | /search/?q=bread | dipende dalla query |

Parti legate all'utente, utili per le settimane 5-6 (cache): la barra di Wagtail per chi è loggato in admin (`{% wagtailuserbar %}` in `base.html`) e i messaggi Django (`includes/messages.html`). Il sito ha anche l'i18n attivo (`WAGTAIL_I18N_ENABLED`).

## Ordine di migrazione

1. **BlogPage** (settimane 1-2). È l'articolo: corpo a blocchi, autori, tag, meta SEO. Sei esempi bastano per tarare lo strumento di verifica.
2. **BlogIndexPage** (settimane 3-4, primo test della pipeline). Lista con filtro per tag: mette alla prova le URL derivate e i link verso le pagine già migrate.
3. **BreadPage + BreadsIndexPage** (settimane 5-6). Dettaglio più lista paginata: verifica che la pipeline regga un modello diverso con lo stesso schema.
4. **HomePage** (settimane 5-6). La più composita: va fatta quando header, footer e card sono già componenti pronti.
5. Dopo la demo, se avanza tempo: LocationPage, RecipePage, StandardPage, GalleryPage e le rispettive liste.

Restano su Django dietro il proxy: **ricerca** e **modulo contatti** (dinamici, POST, CSRF) e l'admin. È un buon esempio di migrazione graduale: non tutto deve passare al nuovo frontend.
