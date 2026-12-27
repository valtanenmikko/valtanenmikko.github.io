@AGENTS.md

Mikon portfolio rekrytoijille. Staattinen Next.js-vienti, julkinen repo, osoite https://valtanenmikko.github.io.

## Julkaisu

Push `main`iin julkaisee sivun (`deploy.yml`, Pages-lähde GitHub Actions).

1. `npm run lint && npm run build`, sitten `git checkout next-env.d.ts`.
2. Commitoi myös `lib/turkumove-stats.json`, jos build muutti sitä. Pushaa `main`.
3. Julkaisu on valmis, kun live-sivulta löytyy muutoksen teksti.

Jos ajo päättyy tilaan `startup_failure`, syy on todennäköisesti GitHub-tilissä eikä workflow-tiedostossa.

## Sisältö

- Kaikki tekstit ovat `lib/i18n.ts`:ssä, EN ja FI aina yhdessä. Metakuvaus on `app/layout.tsx`:ssä.
- `prebuild` hakee TurkuMoven paikkamäärän `turkumove.fi/venues.json`:sta. Cloudflare estää GitHubin palvelimet (403), joten luku päivittyy vain paikallisella buildilla. Aja build ennen julkaisua.
- Tekstityyli: konkreettista ja lyhyttä, kuin ihmisen kirjoittamaa. Suomeksi uusi lause pisteellä, ei kaksoispisteellä.
- Saavutettavuus: napautuskohteet vähintään 44 px, AA-kontrastit (`--accent-text`, `--teal-text`), ei vaakavieritystä 390 px:llä.
- Buildin jälkeen: `find . -path ./node_modules -prune -o -path ./.git -prune -o -path ./.next -prune -o -path ./out -prune -o -type f -empty -print`. Hook luo joskus tyhjiä roskatiedostoja. Poista ne ennen committia.

## Päätöslokki

Hyväksytty:
- Fontit IBM Plex Sans ja IBM Plex Mono. Syne hylättiin.
- Hakee: data engineering- ja AI-rooleja, Turku · Hybrid · Remote.
- infra-intelligence on pääprojekti (demo ja repo linkitetty).
- Oppimisavustajan prototyyppikortti pysyy yleisellä tasolla, tekstinä ilman kuvaa.
- Yhteystiedot vain sähköposti ja LinkedIn. GitHub-linkki jäi pois, kun kaikki repot olivat yksityisiä. Voi palauttaa, koska portfolio ja infra-intelligence ovat nyt julkisia.
- Repo julkiseksi 2026-11-09, koska ilmainen tili ei tue Pagesia yksityisestä repostä.

Hylätty:
- CV-latauslinkki heroon.
- Päivittäinen ajastettu rebuild (TurkuMove-haku ei onnistu GitHubin palvelimilta).
