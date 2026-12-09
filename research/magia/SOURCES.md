# MAGIA: source registry (2026-12-01)

Rule: never invent rituals, seals, names, references or missing steps. Every archived ritual has a source with a page or chapter and an authenticity class:
- **A**: primary text, reliably dated.
- **B**: primary text, later copy or edition.
- **C**: pseudepigraphic grimoire (attributed to Solomon, Moses or a Pope); the text is old but the attribution is legendary.
- **D**: 19th–20th-century reconstruction or compilation (Golden Dawn, Crowley).
- **E**: modern or unverified.

Harmful rituals (harm, coercion of a person, necromancy for injury) go to the archive only, with no practical instructions on the site.

## Books in `books/რიტუალები`

| File | Work | Edition | Text | Class |
|---|---|---|---|---|
| 243125…pdf | Picatrix? ("mansion" was not found; content to check) | ? | yes | — |
| Betz | *Greek Magical Papyri in Translation* (PGM) | Betz 1986/1992 | yes | A |
| cu31924026874523 | *Demotic Magical Papyrus of London and Leiden* | Griffith & Thompson 1904 | yes | A |
| Sepher ha-Razim | *Sepher ha-Razim* | Morgan tr. 1983 | yes | A/B |
| Gaster | *Sword of Moses* (Ḥarba de-Moshe) | Gaster 1896 | yes | B |
| b24884170 | Iamblichus, *De Mysteriis* | Taylor tr. | yes | A (theory, not ritual) |
| Peterson | *Sworn Book of Honorius* | Peterson | yes | B/C |
| b24884431 | *Key of Solomon* | Mathers 1889 | yes | C |
| cu31924006718757 | Agrippa *Fourth Book* + Heptameron + Arbatel | Turner 1655 (scan) | partly | C (Heptameron), B (Arbatel) |
| Arbatel | *Arbatel* | Peterson | yes | B |
| cu31924028928236 | Agrippa, *Three Books*, **Book I only** | 1898 | yes | B |
| ilide.info-…book-of-oberon… | *Book of Oberon* | Harms, Clark, Peterson 2015 | **no: a preview (contents + 2 pp. of intro) padded with junk text and an advert; a real copy is needed** | B |
| b33028308 | *Grimoire du Pape Honorius* | French | yes | C |
| Grimoirium Verum / Grand Grimoire | — | — | yes | C |
| Black Pullet | — | — | yes | C/E |
| Sixth and Seventh Books of Moses | — | 19th century | yes | C/E |
| 2301096R | *Secrets of Albertus Magnus* | — | yes | C |
| Crowley | *Magick in Theory and Practice* | 1929 | yes | D |
| Abramelin (Dehn) | *Book of Abramelin* | Dehn/Guth 2006 | **no text (scan)** | B |
| _lcsyIJwV.pdf | unknown, 394 pp. | — | **no text** | ? |
| Unconfirmed 35303.crdownload | Corpus Hermeticum (incomplete download, duplicate) | — | — | — |

## Missing (requested from the owner)
- Agrippa, *Three Books*, **Book II** (kameas II.22, mansions II.33, hours II.34): Tyson 1993 or the 1651 facsimile.
- *Picatrix*: Greer & Warnock 2010/2011 or Attrell & Porreca 2019.
- An OCR'd or text copy of Abramelin.

## Engines (deterministic, `web/src/lib/engines/magia`)
- **Planetary hours:** unequal hours; Chaldean order; the day starts at sunrise (Heptameron; Agrippa II.34).
- **The seven kameas:** checked by tests (15, 34, 65, 111, 175, 260, 369). The arrangement still needs checking against a Book II facsimile.
- **28 Arabic mansions:** equal 12°51′26″ arcs from 0° Aries. These are separate from the Indian nakshatras. The names follow the Agrippa II.33 spelling and need verification.

## Added by the owner, 2026-12-01 evening
| File | What it is | Usable |
|---|---|---|
| bookofsacredmagi00abra.pdf | *Book of the Sacred Magic of Abramelin*, tr. Mathers 1898 (Internet Archive) | yes, text, public domain (class B) |
| Henry Cornelius Agrippa … Book 3.pdf | Agrippa, *Three Books*, **Book III** (English) | yes, text |
| Three Books Of Occult Philosophy PDF.pdf | **Bookey summary** (about 150 pp.), NOT Tyson's edition | no (secondary summary) |
| Picatrix … غاية الحكيم.pdf | Arabic original, scanned images (218 pp.) | needs Arabic OCR; no translation |
| cu31924028928236 (1).pdf | duplicate of Agrippa Book I | — |
| Ambrogio.pdf, Towards A Scientific Understanding Of Fengshui.pdf | feng shui articles (wrong folder) | move to the feng shui folder |

**Still missing:** Agrippa **Book II** (kameas II.22, seals and sigils, mansions II.33, hours II.34). A Picatrix translation (Greer & Warnock, or Attrell & Porreca).

- 2026-12-02: Abramelin (Mathers 1898) Book II ch. XIII (Angel, pp. 81-85), XIV-XVIII (convocation, pp. 86-104; names ch. XIX summarised: 4 Princes, 8 Sub-Princes only), XX (rules, pp. 123-128); Book III harmful chapters VIII, XIII, XX, XXII, XXIII recorded as archival (no squares).

- 2026-12-02: Use of the Psalms (Selig 1788, Sixth and Seventh Books of Moses, New York 1880, PD): Psalms 4, 5, 8 (+47), 17, 57 as step cards with verbatim prayers; healing uses not taken (no health claims).
- 2026-12-02: Grimoire du Pape Honorius (b33028308, dated "Rome 1760"): protection prayer (PDF p. 112) and divining rod (p. 122) as step cards, French verbatim; kid sacrifice + Lucifuge pact (p. 56 ff.) archival. Lottery prayer skipped (Latin OCR corrupt). grandgrimore00clym = Clymer 1910 compilation, not the French Grand Grimoire; "Grand Grimoire Content.pdf" = Grimoirium Verum (Legard 1999 PDF, translation rights unclear) - not used.

- 2026-12-08: Key of Solomon (Mathers 1889, PD), 11 more chapters: I.13 Magic Carpet (pp. 49-50), I.15 Favour and Love (53-54), II.2 Master (75-77), II.7 place (84-86), II.8 wand/staff/sword/burin (86-89; knives with animal blood omitted), II.14 pen and ink (97-98), II.17 parchment, simpler method only (100-103), II.18 wax and earth (103-104), II.19-20 needle and silk (104-105), II.21 characters and consecration of the Book (106-107). Archival: II.16 bat's blood, II.17 unborn parchment, II.22 sacrifices. II.3 (disciples) not reproduced: it involves a child.
- 2026-12-09: Agrippa Book III (Freake 1651, Peterson transcription): ch. LIII–LVI preparation for oracles, ch. LXII method of consecration (commemoration). III.XXX 'nine chambers' (Aiq Bekar) noted for a future Sigil Studio. LVII animal parts not used.
- 2026-12-09: Sigil Studio (/magia/sigil) built from Agrippa III.XXX nine chambers. Owner-approved Georgian adaptation: thousands = 4 points, ჵ = 5, უ → ო + ჳ; joined figure = marks set edge to edge (our convention, the book gives no rule).
- 2026-12-09: Sworn Book of Honorius (Peterson 2016): LI.16–17 request before a court case; CXXXIX.6–7 and CXL the wand and the whistle. The CXXXVII ink blessing is about blood: text not given. Words are kept inside the steps (the edition is under copyright).
