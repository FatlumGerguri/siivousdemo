//logic.ts

import type { Cleaner, Shift } from "./data";

// menevätkö kaksi vuoroa päällekkäin? (8-10 ja 10-12 Eivät menee)
export function overLaps(a: Shift, b: Shift) {
    return a.start < b.end && b.start < a.end;
}

// Siivoja sairastuu: hänen keskenräiset vuoronsa jäävät ilman tekijää
export function markSick(cleanerId: string, cleaners: Cleaner[], shifts: Shift[]) {
    return { 
        cleaners: cleaners.map((c) => (c.id === cleanerId ? { ...c, sick: true} : c)),
        shifts: shifts.map((s) => 
            s.cleanerId === cleanerId && s.status !== "valmis"
                ? { ...s, cleanerId: null, status: "ei_tekijaa" as const} : s 
        ),
    };
}

// Käy kaikki siivojat läpi ja kertoo, kuka sopii korvaajaksi ja miksi muut eivät sovi
export function checkReplacement(shift: Shift, cleaners: Cleaner[], shifts: Shift[]) {
    return cleaners.map((c) => {
        if (c.sick) return {cleaner: c, ok: false, reason: "sairaana"};
        const clash = shifts.find(
            (s) => s.cleanerId === c.id && s.id !== shift.id && overLaps(s, shift)
        );
        if (clash)
            return {cleaner: c, ok: false, reason: `päällekkäinen vuoro ${clash.start}-${clash.end}`};
        return {cleaner: c, ok: true, reason:"vapaana"};
    } );
}
// Korvaaja valitan: vuoro saa uuden tekijän ja palaa tilaan "suunniteltu"
export function assign(shiftId: string, cleanerId:string, shifts: Shift[]) {
    return shifts.map((s) => s.id === shiftId ? { ...s, cleanerId, status: "suunniteltu" as const} : s);
}

// Siivoja paranee: hän on taas käytettävisä korvaajaksi
export function markHealthy(cleanerId: string, cleaners: Cleaner[]) {
    return cleaners.map((c) => (c.id === cleanerId ? { ...c, sick: false} : c));
}