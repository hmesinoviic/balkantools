# BalkanTools
Besplatni online alati • Next.js 16.5.3 / React 19 / TypeScript / CSS

## 1. Pokretanje na Windowsu (najlakše)
1. Raspakuj ZIP na Desktop. Ako već imaš folder `balkantools`, preimenuj stari u `balkantools-backup` da ne prepišeš svoje izmjene.
2. Otvori novi raspakovani folder (onaj koji direktno sadrži package.json) u VS Codeu: File → Open Folder.
3. Provjeri Node.js: `node -v`. Preporučena verzija: Node.js 24 LTS; Next.js zahtijeva kompatibilnu noviju verziju Node-a.
4. U terminalu izvrši:
   ```powershell
   npm.cmd ci
   npm.cmd run dev
   ```
   Otvori http://localhost:3000 u pregledniku. Ako je port zauzet, koristi URL iz terminala.
   Alternativa: dvoklik na START-WINDOWS.bat.
5. Provjera prije objave:
   ```powershell
   npm.cmd run typecheck
   npm.cmd test
   npm.cmd run build
   ```
   Statički produkcijski fajlovi nastaju u folderu out. Ne treba Node server u produkciji. Ne dodaj out ni node_modules u Git.

## 2. Šta je implementirano
17 zasebnih alata, pretraga, kategorije, dark/light, BS/EN, responzivan izgled, SEO metadata, sitemap i robots.txt, osnovne stranice privatnosti/uslova/kontakta.
- Kalkulatori: popust, kredit, gorivo, valuta, ocjene, datumi, plata, uvoz auta, registracija, osnovna matematika, putovanje, jedinice, brojač riječi.
- Datoteke: QR PNG, PDF spajanje i izdvajanje stranica, kompresija/konverzija slika (JPEG/PNG/WebP), CV sa štampom/Save as PDF.
- Obrada se odvija lokalno; nije potreban backend ni račun.
- Finansijski kalkulatori daju procjene. Plata koristi stope i odbitak koje sam uneseš; uvoz i registracija sabiraju već poznate iznose; kurs je ručni. Nisu implementirane automatske državne tarife, službeni obračun poreza ni žive valute.
- Bosanski je jezik statičkih SEO stranica. English je interaktivni izbor jezika, bez zasebnih indeksiranih EN URL-ova.
- Nema aktivnog analitičkog ni oglasnog servisa. Nema stvarnog primanja novca dok ne odobriš i povežeš servis.

## 3. Domena i kontakt (prije produkcijskog builda)
Kopiraj `.env.example` kao `.env.local`:
```powershell
Copy-Item .env.example .env.local
```
Otvori .env.local i postavi vlastiti **stvarni** URL i kontakt:
```dotenv
NEXT_PUBLIC_SITE_URL=https://tools.hmesinovic.dev
NEXT_PUBLIC_CONTACT_EMAIL=
```
Ako kupiš drugu domenu, promijeni prvu vrijednost na tu adresu. Bez završne kose crte. Kontakt postavi na javnu adresu koju želiš koristiti za ovaj portal. U Cloudflare Pages također unesi iste env vrijednosti (Settings → Variables and Secrets / Environment variables, production). Ponovi deploy nakon promjena. Sitemap, robots.txt i canonical tagovi se generišu automatski.
Podrazumijevani URL je radna pretpostavka, ne dokaz da je poddomena već aktivna.

## 4. GitHub — novi repozitorij
Otvori https://github.com/new. Kreiraj repo naziva balkantools, public ili private po izboru. Bez README, gitignore i licence na GitHubu (već postoji lokalni README i gitignore).
U terminalu u raspakovanom projektu:
```powershell
git init
git add .
git commit -m "Launch BalkanTools"
git branch -M main
git remote add origin https://github.com/hmesinoviic/balkantools.git
git push -u origin main
```
Ako koristiš drugo GitHub korisničko ime, ispravi URL. Ako repo već postoji, nemoj forsirati push: prvo provjeri `git remote -v` i stanje repozitorija.

## 5. Cloudflare Pages (statički hosting)
Otvori https://dash.cloudflare.com . Workers & Pages → Create application → Pages → Import an existing Git repository → poveži GitHub → izaberi balkantools.
- Framework preset: Next.js (Static HTML Export)
- Production branch: main
- Build command: npm run build
- Build output directory: out
- Root directory: prazno / korijen repozitorija
- Ako je potrebno, postavi NODE_VERSION=24 i NEXT_PUBLIC_SITE_URL / NEXT_PUBLIC_CONTACT_EMAIL prije deploya.
Deploy. Dobit ćeš stvarni `*.pages.dev` URL. Testiraj početnu stranicu i nekoliko alata. Svaki push na main pokreće novi deploy. Plan i limiti hostinga ovise o Cloudflare uslovima.

**Ako koristiš tools.hmesinovic.dev bez kupovine nove domene:**
1. Na Pages projektu izaberi Custom domains → Set up a custom domain → tools.hmesinovic.dev.
2. Na Name.com DNS-u kreiraj CNAME, Host: tools, Answer: stvarna adresa projekta koju je Cloudflare dodijelio (npr. balkantools.pages.dev, bez https://). TTL 300 ili default.
3. Čekaj aktivaciju i HTTPS. Ne mijenjaj postojeće A zapise, www zapis ili nameservere hmesinovic.dev jer su vezani za portfolio.
4. Podesi NEXT_PUBLIC_SITE_URL na https://tools.hmesinovic.dev, rebuild/redeploy.

**Ako registruješ novu zasebnu apex domenu:**
Dodaj samo novu domenu kao Cloudflare zone i na registraru postavi Cloudflare nameservere za tu novu domenu. U Pages → Custom domains izaberi novu domenu i slijedi DNS upute. Ne mijenjaj nameservere portfolija. Podesi env URL, rebuild i redeploy.

Službene upute:
- https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/
- https://developers.cloudflare.com/pages/configuration/custom-domains/
- https://nextjs.org/docs/app/guides/static-exports

## 6. Google Search Console
Nakon što domena radi preko HTTPS-a:
- https://search.google.com/search-console/ → Add property → Domain (ili URL prefix)
- Verifikuj prema uputama (obično DNS TXT). Ne briši portfolio property.
- Sitemaps → pošalji https://TVOJA-DOMENA/sitemap.xml.
- URL Inspection → testiraj početnu stranicu i nekoliko pojedinačnih alata (npr. /alati/kalkulator-popusta/) → Request indexing.
- Provjeri /robots.txt i /sitemap.xml u pregledniku. Indeksiranje nije garantovano i može trajati.

## 7. MetricFlow
Napravi zaseban website u MetricFlow dashboardu s finalnom domenom. Ne koristi isti website ID kao portfolio.
Kopiraj TAČNU tracking skriptu koju dobiješ. U `src/components/Analytics.tsx` nalazi se prazna komponenta koja se poziva jednom u root layoutu. Kad znaš tačnu skriptu, dodaj je kroz Next.js `Script` iz `next/script` (sa odgovarajućim src, data atributima i strategy="afterInteractive") ili slijedi posebne upute MetricFlowa za Next.js. Ne izmišljaj tracking ID, URL ili atribute. Ako praćenje SPA navigacije nije automatsko, koristi dokumentovani page-view API. Testiraj posjetu u privatnom prozoru.
Prije uključenja provjeri stvarnu politiku privatnosti, obradu ličnih podataka i eventualnu obaveznu saglasnost. Ažuriraj src/components/Legal.tsx sa konkretnim analitičkim provajderom, svrhom, rokovima i izborima posjetioca. Ne učitavaj skripte koje traže privolu prije nego posjetilac pristane.

## 8. AdSense i zarada
Objavi i razvijaj originalan koristan sadržaj. Kada imaš stabilnu stranicu i stvaran sadržaj, podnesi prijavu na https://adsense.google.com/ za svoju domenu (provjeri prihvatljivost domene). Dovrši provjeru vlasništva, identiteta, uslove i payment profil. Google odlučuje o odobrenju.
Nakon dobijanja publisher ID-a slijedi AdSense upute za stvarni skript i ads.txt; ads.txt dodaj pod public/ads.txt samo s tačnim podatkom koji dobiješ od Googlea. Uključi odgovarajući consent/CMP, uključujući Googleove zahtjeve za EEA, UK i Švicarsku gdje su primjenjivi. Dopuni privatnost i uslove prije učitavanja oglasa. Ne klikaj svoje oglase niti traži druge da to rade. Ne postoji garantovan prihod ili rok za isplatu; isplata zavisi od stvarnog salda, odobrenja i odabranog profila.
Ne uključuj reklame prije nego što su stranica, saglasnosti i račun spremni.

## 9. Održavanje
Dodavanje alata: src/lib/tools.ts (opis, kategorija, slug, upute), src/components/CalculatorTools.tsx ili FileTools.tsx (funkcionalnost). Svi URL-ovi se generišu iz kataloga. Testiraj formule, naročito ako dodaješ porezne ili druge regulatorne kalkulatore.
Dizajn: src/app/globals.css. Lokalni preferirani jezik i tema: src/components/Providers.tsx.
Za objavu: git add . ; git commit -m "Update tools" ; git push.

## 10. Provjera ove verzije
- Produkcijski Next.js build: uspješan; 17 zasebnih stranica alata.
- TypeScript provjera i svih 10 unit testova: uspješni.
- Chromium: provjereni pretraga, kategorije, tema, promjena jezika, svih 17 URL-ova, kalkulator popusta, QR PNG download, PDF spajanje/izdvajanje, preuzimanje slike, CV pregled i mobilni prikaz (bez horizontalnog overflowa).
- SEO endpointi sitemap.xml i robots.txt vraćaju uspješan odgovor na lokalnom statičkom serveru.
- Nije testirano na korisnikovom Windows računaru niti objavljeno na hosting.
