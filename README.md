# Contor Finanțe

Aplicație web pentru evidența banilor lună de lună (RON, EUR, USD, GBP) și o listă de cumpărături pe zile. Nu are nevoie de bază de date sau instalare.

## Cum funcționează evidența

- Ai o listă de **conturi**, fiecare într-o valută (ex.: Cont curent RON, Economii EUR, Dolari cash USD).
- Pentru fiecare lună scrii **soldul de la sfârșitul lunii** al fiecărui cont.
- Când începi o lună nouă, soldurile se **copiază automat** din luna trecută și se ia **cursul BNR**. Schimbi doar ce s-a modificat.
- Vezi totalul în lei și în euro, diferența față de luna trecută (din bani și din curs valutar), cât ai cheltuit (dacă scrii banii intrați) și un istoric cu grafic.
- Datele din versiunea veche se mută automat la prima deschidere (versiunea veche rămâne și ea salvată în browser).

## Fișiere

| Fișier | Rol |
| --- | --- |
| `index.html` | Aplicația completă (pagina, stilurile și scriptul) |
| `api/curs.js` | Ia cursul BNR (EUR, USD, GBP) pentru o lună; rulează automat pe Vercel |
| `vercel.json` | Setări pentru Vercel (adrese curate, antete de bază) |
| `favicon.svg` | Iconița din tab-ul browserului |
| `.gitignore` | Fișiere pe care Git le ignoră |
| `README.md` | Acest ghid |

## Publicare pe Vercel din GitHub

1. Creează un repository nou pe GitHub și urcă toate fișierele de mai sus în rădăcina lui (**Add file → Upload files**).
2. Pe Vercel apasă **Create New → Project**, alege **GitHub** și găsește repository-ul.
3. Apasă **Import**. La **Framework Preset** alege **Other**; restul rămâne la valorile implicite.
4. Apasă **Deploy**. Primești o adresă de forma `nume-proiect.vercel.app`.

După aceea, de fiecare dată când încarci o versiune nouă a lui `index.html` în repository, Vercel republică automat.

## Unde se salvează datele

Pe Vercel datele se salvează **în browserul** de pe dispozitivul folosit (localStorage). Asta înseamnă:

- pe telefon și pe calculator vei avea date separate;
- dacă ștergi datele site-ului din browser, se pierd;
- un browser în mod privat nu păstrează datele.

Nu există o copie în cloud. Dacă ai nevoie de date comune între dispozitive, aplicația trebuie conectată la o bază de date.

## Cursuri valutare

Cursul se ia automat de la BNR prin `api/curs.js` (pentru lunile trecute, ultimul curs din lună). Dacă BNR nu răspunde, aplicația încearcă cursul BCE, iar dacă nici acela nu merge, îl poți scrie de mână în panoul „Curs”.

## Copie de siguranță

Din panoul „Profil și copie de siguranță” poți descărca toate datele într-un fișier `.json` și le poți încărca pe alt dispozitiv.
