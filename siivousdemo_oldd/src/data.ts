// data.ts


// Vuoron mahdolliset tilat
export type Status = "suunniteltu" | "kaynnissa" | "valmis" | "ei_tekijaa";

export type Cleaner = {
    id: string;
    name: string;
    sick: boolean;
};

export type Shift = {
    id: string;
    site: string;       // kohde
    start: number;      // alkamistunti, esim. klo 9
    end: number;       // päätymisunti
    cleanerId: string | null;  // null tarkoittaa ei tekijä
    status: Status;
};

// Kuvitteelliset siivoojat Demo varten
export const initialCleaners: Cleaner[] = [
    {id: "c1", name: "Teemu K.", sick: false},
    {id: "c2", name: "Mikko L.", sick: false},
    {id: "c3", name: "Saran S.", sick: false},
    {id: "c4", name: "Leena M.", sick: false},
    {id: "c5", name: "Jari H.", sick: false},
];
// Kuvitteelliset kohteet ja päivän vuorot
export const initialShifts: Shift[] = [
    {id: "s1", site: "Toimisto Esimerkki Oy",   start: 7,   end: 9,     cleanerId: "c1", status:"valmis"},
    {id: "s2", site: "Kauppakeskus Demo",       start: 8,   end: 11,    cleanerId: "c2", status:"valmis"},
    {id: "s3", site: "päiväkoti Aurinko Oy",    start: 9,   end: 12,    cleanerId: "c1", status:"suunniteltu"},
    {id: "s4", site: "Kauppakeskus Demo",       start: 12,  end: 15,    cleanerId: "c3", status:"suunniteltu"},
    {id: "s5", site: "Koulu Demo",              start: 9,   end: 11,    cleanerId: "c4", status:"suunniteltu"},
    {id: "s6", site: "Toimisto Esimerkki Oy",   start: 13,  end: 16,    cleanerId: "c1", status:"suunniteltu"},
    {id: "s7", site: "Koulu Demo",              start: 7,   end: 9,     cleanerId: "c5", status:"valmis"},
];