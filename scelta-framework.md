# Framework: Astro, non Next.js

**Scelta: Astro**, con i dati letti dall'API di Wagtail.

Il sito di partenza è fatto di pagine di contenuto generate lato server, quasi senza JavaScript. Astro produce di default HTML senza JS e aggiunge interattività solo dove serve (le "isole"). Il risultato resta molto vicino all'HTML dei template Django, e questo conta: lo strumento di verifica confronta screenshot, meta tag, link e testo, e meno cambia la struttura della pagina, meno differenze inutili ci sono da spiegare.

Altri motivi:

- **Template simili a quelli di partenza.** I file `.astro` sono HTML con un'intestazione di codice. La traduzione da `{% block %}` e `{% include %}` a layout e componenti è quasi uno a uno, quindi più facile da far fare a un agente e da controllare a mano.
- **Rendering per pagina.** Ogni rotta può essere statica o lato server. Gli articoli si generano statici e si mettono in cache; ciò che dipende dall'utente si carica lato browser, come previsto nelle settimane 5-6.
- **Convive bene dietro un proxy.** Non ha bisogno di possedere tutto il dominio né di un runtime particolare: nginx o Caddy mandano ad Astro solo le pagine migrate.
- **Meno concetti da gestire.** Niente React Server Components, client/server boundary o cache del framework da capire prima di poter fidarsi del risultato.

Quando Next.js sarebbe stato meglio: se il sito avesse molte parti interattive (area utente, commenti, pagamenti) o se il cliente avesse già un team React. In un'offerta reale per un sito editoriale è una domanda da fare subito. Per Edgeworks la cosa da dimostrare è il metodo (scheda, migrazione, verifica), che resta uguale con qualunque framework di destinazione.

L'API v2 è già attiva in bakerydemo (`/api/v2/pages/?type=blog.BlogPage` restituisce le 6 pagine). Da verificare nella settimana 1: che esponga tutti i campi che servono alla BlogPage (StreamField, autori, tag, immagini nelle varie misure). Se manca qualcosa, si aggiunge un endpoint su Django, non si legge il database direttamente.
