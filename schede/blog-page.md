# Scheda: BlogPage

Prima scheda, scritta a mano. Servirà da modello per l'agente analista (settimane 3-4).

## Dove sta

- Modello: `bakerydemo/blog/models.py`, `BlogPage` (padre: `BlogIndexPage`)
- Template: `templates/blog/blog_page.html`, che estende `base.html` e include `base/include/header-blog.html`
- Blocchi del corpo: `templates/blocks/*.html`, definiti in `base/blocks.py` (`BaseStreamBlock`)
- URL: `/blog/<slug>/`, 6 pagine pubblicate

| id | slug | blocchi usati |
|---|---|---|
| 62 | wild-yeast | paragraph, image |
| 68 | bread-circuses | paragraph, image |
| 72 | icelandic-baking | paragraph, image |
| 73 | joy-baking-soda | paragraph, image |
| 74 | sliced-bread | paragraph, image, block_quote |
| 77 | desserts-benefits | paragraph, image; nel testo c'è un embed YouTube |

Blocchi definiti ma non usati da nessun articolo: `heading_block`, `embed_block`, `details_block`. Vanno migrati lo stesso, ma non si possono verificare con il confronto.

## Cosa mostra la pagina e da dove arriva

| Parte | Nel template | Nell'API v2 standard | Problema |
|---|---|---|---|
| `<title>`, description, canonical, og:* | `base.html` | `title`, `meta.seo_title`, `meta.search_description`, `meta.html_url` | manca `title_suffix` (SiteSettings), `site_name`, l'immagine og `fill-1200x630` |
| Menu principale | `top_menu`: figli della root con `show_in_menus`, classe `active` | si ottiene con `?child_of=<root>&show_in_menus=true` | da rifare; la classe CSS è il titolo in minuscolo senza spazi |
| Breadcrumb | `breadcrumbs`: antenati, il primo si chiama "Home" | `meta.parent` dà solo il padre | serve la catena completa |
| Hero | `<picture>` avif/webp/jpeg, `fill-800x650` e `fill-1920x600` | solo `image_hero`, una rendition avif | **mancano formati e misure** |
| Titolo, sottotitolo, introduzione | campi | presenti | ok |
| Data | `date_published` col formato Django `Jan. 12, 2019` | ISO `2019-01-12` | formattarla in Astro come fa Django (formato AP: "Jan.", "Feb.", "March", "April", "May", "June", "July", "Aug.", "Sept.", "Oct.", "Nov.", "Dec."; giorno senza zero) |
| Autori | nome, cognome, avatar `<picture>` `fill-50x50-c100` | solo id della persona | **mancano nomi e avatar** |
| Corpo: paragrafo | `richtext` già convertito in HTML | rich text nel formato del database | **embed e link interni non risolti** (es. `<embed embedtype="media" ...>` nella pagina 77) |
| Corpo: immagine | `<figure>` con `<picture>` `fill-400x220`, `fill-600x338` e didascalia "caption - attribution" | una sola rendition `fill-600x338` | **mancano formati e misure** |
| Tag | link `/blog/tags/<slug>/` | solo i nomi | manca lo slug; l'ordine nell'HTML (yeast, fermentation) è diverso da quello dell'API (fermentation, yeast) |
| Footer | link da GenericSettings, testo da snippet `FooterText` | non esposti | **mancano** |
| Tema chiaro/scuro | script inline in `<head>` + `js/main.js` | - | copiare script e asset statici così come sono |
| Barra admin, messaggi | `wagtailuserbar`, `messages` | - | dipendono dall'utente: fuori dalla settimana 1, si vedono nelle settimane 5-6 |

## Decisione

L'API standard non basta per una pagina identica. Si aggiunge un endpoint di sola lettura su Django che restituisce la pagina **pronta da disegnare ma non già disegnata**:

- i dati strutturati di tutti i blocchi, rich text già convertito in HTML (con link ed embed risolti);
- per ogni immagine le rendition nelle misure e nei formati usati dal template;
- autori con nome e avatar, tag con slug e URL nell'ordine del template;
- un blocco "sito" con menu, breadcrumb, footer, title_suffix e site_name.

Il markup (`<figure>`, `<picture>`, classi CSS) lo scrive Astro: è quello il lavoro di migrazione. Se Django restituisse l'HTML già pronto, il confronto passerebbe ma non avremmo migrato niente.

L'endpoint vive nel nostro repository come app Django a parte (`backend/`), montata nel container di bakerydemo con un `docker-compose.override.yml`, un settings e un urls nostri che importano quelli di bakerydemo. In questo modo bakerydemo resta intatto e aggiornabile.
