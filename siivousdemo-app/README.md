# Siivousvuorojen toiminnanohjaus – minidemo

Selaimessa toimiva demo, joka auttaa työnjohtajaa hoitamaan päivän siivousvuorot
ja korvaamaan sairastuneen siivoojan vuorot nopeasti.

   - **Demo:** [Verce Linki](https://siivousdemo-delta.vercel.app/)
   - **Käyttäjätunnus/salasana:** ei tarvita, demo ei vaadi kirjautumista.
   - **Lähdekoodi:** https://github.com/FatlumGerguri/siivousdemo

> Demo käyttää vain keksittyä esimerkkidataa. Siinä ei ole oikeita henkilötietoja
> eikä yhteyksiä yritysjärjestelmiin.

## Ratkaistava ongelma

Kun siivooja sairastuu aamulla, työnjohtaja joutuu käsin selvittämään, mitkä vuorot
jäävät tyhjiksi ja kuka voisi hoitaa ne ilman päällekkäisiä vuoroja. Se on hidasta
ja virhealtista. Demo tekee tarkistuksen automaattisesti.

## Mitä demossa voi kokeilla

1. **Perustyönkulku:** vuoro etenee tilasta *Suunniteltu* → *Käynnissä* → *Valmis*.
2. **Poikkeustilanne:** paina siivoojan kohdalla *Ilmoita sairaaksi*.
   - Hänen keskeneräiset vuoronsa muuttuvat tilaan *Ilman tekijää* ja näkyvät punaisella.
   - Valmiit vuorot säilyvät ennallaan.
   - Näkyviin tulee ilmoitus, montako vuoroa jäi ilman tekijää.
3. **Korvaajan haku:** paina *Etsi korvaaja*. Jokaisesta siivoojasta näkyy, kelpaako hän
   ja jos ei, miksi (sairaana tai päällekkäinen vuoro). Valitse sopiva, jolloin vuoro
   palaa tilaan *Suunniteltu*.
4. **Ei vapaita korvaajia:** jos kukaan ei kelpaa, sovellus kehottaa ottamaan yhteyttä asiakkaaseen.
5. **Palauta töihin** poistaa sairaustilan. **Palauta demodata** palauttaa alkutilanteen.

**Esimerkki:** sairastuta *Teemu K.* Hänen kaksi keskeneräistä vuoroaan jäävät ilman tekijää.
Kun avaat korvaajahaun vuorolle *Päiväkoti Aurinko 09:00–12:00*:

- Sara S. ja Jari H. ovat vapaita.
- Mikko L. ja Leena M. eivät kelpaa, koska heillä on päällekkäinen vuoro.

Kokeile myös sairastuttaa useampi siivooja, jolloin vapaita korvaajia ei välttämättä ole.

## Käynnistysohje

Vaatimukset: Node.js 20 tai uudempi (tarkista `node -v`)

```bash
npm install
npm run dev
```

Avaa selaimessa osoite, jonka terminaali näyttää (yleensä http://localhost:5173).

- Testit: `npm test`
- Tuotantoversio: `npm run build`

## Tekniset valinnat

- **React + TypeScript (Vite):** nopea kehitysympäristö, ja tyypit estävät virheitä
  (esim. vuoron tilat ovat tyyppi, eivät vapaata tekstiä).
- **Logiikka erillään käyttöliittymästä** (`src/logic.ts`): puhtaat funktiot, joita
  on helppo testata.
- **Ei palvelinta eikä tietokantaa:** demo on staattinen ja turvallinen julkaista.
- **Päällekkäisyyssääntö:** vuorot 8–10 ja 10–12 eivät mene päällekkäin.
- **Palaava siivooja ei saa vuoroja automaattisesti takaisin:** työnjohtaja on voinut jo
  antaa vuorot toiselle, joten uudelleenjako tehdään tarkoituksella käsin.

## Testaus

- Yksikkötestit (Vitest): `overlaps`, `markSick`, `checkReplacement`, `assign`, `markHealthy`.
- Käsin testattu: sairastuminen, korvaajan valinta, tilanne ilman vapaita korvaajia,
  usean siivoojan sairastuminen, palauta töihin, palauta demodata, ilmoituksen automaattinen katoaminen.

## Rajaukset ja keskeneräiset asiat

- Tiedot eivät säily sivun päivityksessä (ei tietokantaa).
- Vain yksi päivä, ei kalenterinäkymää.
- Ei käyttäjähallintaa eikä oikeuksia.
- Korvaajaehdokkaita ei järjestetä (esim. matka-aika tai työtunnit huomioiden).
- Ilmoituksia siivoojille ei lähetetä.

## Jatkokehitysideat

- Tietojen tallennus (tietokanta tai localStorage)
- Korvaajien automaattinen suositusjärjestys
- Viikkonäkymä ja useampi päivä
- SMS- tai sähköposti-ilmoitus valitulle korvaajalle