// App.tsx

import { useEffect, useState } from "react";
import { initialCleaners, initialShifts, type Status } from "./data";
import { assign, checkReplacement, markSick, markHealthy } from "./logic";


// Jokainen tilan nimi ja väri
const statusInfo: Record<Status, {label: string; color:string;}> = {
  suunniteltu: {label: "Suunniteltu", color: "#6b7280"},
  kaynnissa: {label: "Käynnissä", color: "#2563eb"},
  valmis: {label: "Valmis", color: "#16a34a"},
  ei_tekijaa: {label: "Ilman tekijää", color: "#dc2626"}
};

  function hour(h: number) {
    return `${String(h).padStart(2, "0")}:00`
  }

export default function App() {
  const [cleaners, setCleaners] = useState(initialCleaners)
  const [selectedShiftId, setSelectedShiftId] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  const [shifts, setShifts] = useState(initialShifts)
  
  useEffect(() => {
    if (notice === null) return;
    const times = setTimeout(() => setNotice(null), 4000);
    return () => clearTimeout(times); 
  }, [notice]);
  
  // Hakee siivojen nimen id:n perusteella
  function cleanerName(id: string | null) {
    if (id == null) return "-";
    return cleaners.find((c) => c.id === id)?.name ?? "?";
  } 
  // Vaihtaa yhden vuoron tilan. Muut vuorot pysyvät ennallaan.
  function setStatus(shiftId: string, newStatus: Status) {
    setShifts((prev) => prev.map((s) => (s.id === shiftId ? { ...s, status: newStatus} : s))
  );
  }
  function reportSick(cleanerId: string) {
    const affected = shifts.filter(
      (s) => s.cleanerId === cleanerId && s.status !== "valmis"
    ).length;
    
    const result = markSick(cleanerId, cleaners, shifts);
    setCleaners(result.cleaners)
    setShifts(result.shifts)
    setNotice(
      affected > 0
      ? `${cleanerName(cleanerId)} sairastui: ${affected} vuoroa jäi ilman tekijää.`
      : `${cleanerName(cleanerId)} sairastui, mutta keskeneräisiä vuoroja ei ollut.`
    )
  }

  function reportHealthy(cleanerId: string) {
    setCleaners(markHealthy(cleanerId, cleaners));
    setNotice(
      `${cleanerName(cleanerId)} on taas töissä. Ilamn tekijä jääneet vuorot pitää edelleen täyttä käsin.`
    );
    //setTimeout(() => setNotice(null), 4000)
  }

  function chooseReplacement(cleanerId: string) {
    if (selectedShiftId === null) return;
    setShifts(assign(selectedShiftId, cleanerId, shifts));
    setSelectedShiftId(null)
  }
  // Palauttaa alkuperäiset esimerkkitiedot
  function resetDemo(){
    setShifts(initialShifts);
    setCleaners(initialCleaners);
    setSelectedShiftId(null);
    setNotice(null)
  }
  // Valittu vuoro ja sen korvaajaehdokkaat
  const selectedShift = shifts.find((s) => s.id === selectedShiftId) ?? null;
  const options = selectedShift ? checkReplacement(selectedShift, cleaners, shifts) : [];
  const anyFree = options.some((o) => o.ok);
  // Lasketaan, montako vuoroa kussakin tilassa on
  const count = (s: Status) => shifts.filter((x) => x.status === s).length;

  return (
    <div style={{maxWidth: 800, margin: "0 auto", padding: 24}}>

      <h1> Päivän vuorot</h1>
      <button onClick={resetDemo}>Palauta demodata</button>
      <p>
        {shifts.length} vuoroa - {count("suunniteltu")} suunniteltu -  {count("kaynnissa")} Käynnissä - {" "}
        {count("valmis")} valmis - {" "}
        <b style={{color: "#dc2626"}}>{count("ei_tekijaa")} ilman tekijää</b>
      </p>
      
      {notice && (
            <div style={{ background: "#fef2f2", border: "1px solid #dc2626", padding: 12, borderRadius: 8, marginBottom: 12 }}>{notice} </div>
          )}
      {/*Vuorot järjestetään alkamisajan mukaan */}
      {[...shifts]
      .sort((a,b) => a.start - b.start || a.id.localeCompare(b.id))
      .map((shift) => {
        const info = statusInfo[shift.status];
        return (
          <div 
            key={shift.id}
            style={{
              display: "flex",
              gap: 16,
              alignItems: "center",
              background: "white",
              padding: 12,
              marginBottom: 8,
              borderRadius: 8,
              borderLeft: `6px solid ${info.color}`,  
            }}
            >
              <span style={{ width: 110}}>
               {hour(shift.start)}-{hour(shift.end)}
              </span>
              <span style={{ flex: 1}}>{shift.site}</span>
              <span style={{ width: 100}}>{cleanerName(shift.cleanerId)}</span>
              <span style={{ width: 110, color: info.color, fontWeight: 600}}>
                {info.label}
              </span>
              <span style={{ width: 150, textAlign: "right" }}>
                {shift.status === "suunniteltu" && (
                  <button onClick={() => setStatus(shift.id, "kaynnissa")}> Aloita</button>
                )}
                {shift.status === "kaynnissa" && (
                  <button onClick={() => setStatus(shift.id, "valmis")}>Merkitse valmiiksi</button>
                )}
                { shift.status === "ei_tekijaa" && (
                  <button onClick={() => setSelectedShiftId(shift.id)}> Etsi korvaaja</button>
                )}
              </span>

            </div>
        );
      })
      }

      {selectedShift && (
        <div style={{ background: "white", padding: 16, borderRadius: 8, marginTop: 16, border: "2px solid #dc2626" }}>
          <h2 style={{ marginTop: 0}}> Korvaaja: {selectedShift.site} {hour(selectedShift.start)}-{hour(selectedShift.end)} </h2>
          {!anyFree && (
              <p style={{color: "#dc2626", fontWeight: 600 }}> Ei vapaita, ota yhteys asiakkaaseen. </p>
          )}

          {options.map((o) =>  (
            <div key={o.cleaner.id} style={{ display: "flex", gap: 12, padding: 4 }}>
              <span style={{ width: 20 }}>{o.ok ? "✔" : "✖"}</span>
              <span style={{ width: 100 }}>{o.cleaner.name}</span>
              <span style={{ flex: 1, color: o.ok ? "#16a34a" : "#6b7280" }}>{o.reason}</span>
              {o.ok && <button onClick={() => chooseReplacement(o.cleaner.id)}>Valitse</button>}
            </div>
          ))}
          <button onClick={() => setSelectedShiftId(null)} style={{ marginTop: 8}}>Peruuta</button>
        </div>
      )}
      <h2>Siivojat</h2>
      {cleaners.map((c) => {
        // Keskeneräiset vuorot, jotka on annettu tälle siivoojalle
        const open = shifts.filter(
          (s) => s.cleanerId === c.id && s.status !== "valmis"
        ).length;

        return (
          <div key={c.id} style={{ display: "flex", gap: 12, padding: 4, alignItems: "center" }}>
            <span style={{ width: 100 }}>{c.name}</span>
            <span style={{ width: 160 }}>
              {c.sick ? (
                <button onClick={() => reportHealthy(c.id)}>Palauta töihin</button>
              ) : (
                <button onClick={() => reportSick(c.id)}>Ilmoita sairaaksi</button>
              )}
            </span>
            {c.sick ? (
              <span style={{ color: "#dc2626", fontWeight: 600 }}>Sairaana</span>
            ) : open === 0 ? (
              <span style={{ color: "#16a34a" }}>Vapaa, ei vuoroja</span>
            ) : (
              <span style={{ color: "#6b7280" }}>{open} keskeneräistä vuoroa</span>
            )}
          </div>
        );
      })}
    </div>
  );

}