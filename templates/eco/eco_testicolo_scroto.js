window.XWAY_TEMPLATES_INDEX.register({
  id: "eco_testicolo_scroto",
  modality: "ETG",
  label: "Ecografia Testicolo / Scroto (Urgenza / PS / Massa)",
  badge: "Urgenza",
  hasContrast: false,
  defaultReportTemplate: {
    tecnica:
      "Esame ecografico scrotale eseguito con sonda lineare ad alta frequenza, completato con studio Color- e Power-Doppler bilaterale comparativo (in clinostatismo e, se indicato, in ortostatismo con manovra di Valsalva). Qualità diagnostica: adeguata.",
    reperti:
      "Didimo destro: in sede scrotale, di normali dimensioni, morfologia ed ecostruttura omogenea, senza lesioni focali. Regolare rappresentazione del segnale vascolare intraparenchimale allo studio Color-Doppler. Assenza di microlitiasi testicolare.\n" +
      "Epididimo destro: di normali dimensioni ed ecostruttura, senza cisti o segni di iperemia.\n" +
      "Tuniche ed emiscroto destro: non idrocele significativo, non ispessimento patologico della parete scrotale. Non segni di varicocele.\n\n" +
      "Didimo sinistro: in sede scrotale, di normali dimensioni, morfologia ed ecostruttura omogenea, senza lesioni focali. Regolare rappresentazione del segnale vascolare intraparenchimale allo studio Color-Doppler. Assenza di microlitiasi testicolare.\n" +
      "Epididimo sinistro: di normali dimensioni ed ecostruttura, senza cisti o segni di iperemia.\n" +
      "Tuniche ed emiscroto sinistro: non idrocele significativo, non ispessimento patologico della parete scrotale. Non segni di varicocele.\n\n" +
      "Funicoli spermatici: di regolare calibro e decorso bilateralmente, senza segni di torsione o ispessimento edematoso.",
    conclusioni:
      "Esame ecografico ed eco-Color-Doppler scrotale nei limiti della norma bilateralmente; in particolare, regolare vascolarizzazione intratesticolare d'ambo i lati in assenza di segni di torsione del funicolo spermatico, processi flogistici acuti o lesioni focali sospette."
  },
  requiredParameters: [
    "Lato sintomatico e confronto diretto con il controlaterale (dimensioni, ecostruttura, segnale Color-Doppler)",
    "Stato del flusso vascolare intratesticolare al Color-/Power-Doppler (conservato e simmetrico, ridotto, assente o aumentato)",
    "In caso di sospetta torsione: eventuale segno del vortice (whirlpool sign) lungo il funicolo spermatico, posizione del didimo ed eventuale ispessimento/iperemia reattiva delle tuniche",
    "Stato degli epididimi (testa/corpo/coda): dimensioni, ecostruttura, vascolarizzazione (iperemia in caso di epididimite)",
    "In caso di sospetta neoplasia / massa testicolare: sede (intratesticolare vs extratesticolare), dimensioni nei 3 assi (mm), ecostruttura (ipoecogena omogenea, eterogenea, cistica/mista), margini, vascolarizzazione interna al Color-Doppler, stato della tunica albuginea e del funicolo spermatico, presenza di microlitiasi testicolare",
    "In caso di trauma: integrità della tunica albuginea, eventuali fratture testicolari, ematocele o ematomi intraparenchimali",
    "Presenza/assenza di idrocele, varicocele (grado e reflusso al Valsalva) o cisti dell'epididimo"
  ],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Confrontare sempre entrambi gli emiscroti (destro e sinistro separatamente), esplicitando sempre lo stato della vascolarizzazione intratesticolare al Color-Doppler.",
    "In caso di sospetta torsione del funicolo spermatico (riduzione o assenza di flusso intratesticolare, whirlpool sign, ingrandimento o eterogeneità del didimo), segnalarlo chiaramente nelle Conclusioni come urgenza chirurgica urologica.",
    "In caso di orchiepididimite/epididimite, specificare quale porzione è coinvolta (testa, corpo, coda), l'iperemia al Color-Doppler, l'eventuale idrocele reattivo e l'ispessimento degli invogli scrotali.",
    "In caso di lesione focale intratesticolare / sospetta neoplasia: descrivere sempre sede precisa, dimensioni nei tre assi in mm, ecostruttura (ipoecogena omogenea suggestiva per seminoma vs eterogenea/mista con aree cistiche o calcificazioni compatibile con forma non-seminomatosa), margini, vascolarizzazione intralesionale al Color-Doppler (ipervascolare vs ipo/avascolare), continuità della tunica albuginea e stato del funicolo spermatico, nonché l'eventuale presenza di microlitiasi testicolare associata e la valutazione del didimo controlaterale.",
    "Se è presente una lesione intratesticolare solida vascolarizzata, raccomandare nelle Conclusioni valutazione urologica prioritaria, dosaggio dei marker sierici (AFP, beta-hCG, LDH) ed eventuale completamento stadiativo (TC torace-addome-pelvi) o RM scrotale nei casi dubbi.",
    "In caso di trauma scrotale, esplicitare sempre l'integrità o l'interruzione della tunica albuginea (rottura testicolare) e la presenza di ematocele/ematomi.",
    "Nelle Conclusioni rimuovere sempre 'nei limiti della norma' e 'assenza di segni di torsione, flogosi o lesioni focali' se negli appunti sono presenti reperti patologici."
  ],
  indications: {
    scroto_acuto: {
      label: "Scroto acuto (rule-out torsione / orchiepididimite)",
      promptRules: [
        "Dare priorità assoluta al confronto della vascolarizzazione intratesticolare bilaterale, alla ricerca del whirlpool sign lungo il funicolo e allo stato di epididimi e idatidi."
      ]
    },
    sospetto_tumore: {
      label: "Sospetta neoplasia / Massa intratesticolare",
      promptRules: [
        "Descrivere la lesione target nei 3 assi, la vascolarizzazione intralesionale, l'infiltrazione/continuità della tunica albuginea e del funicolo, l'eventuale microlitiasi e lo stato del didimo controlaterale; inserire nelle Conclusioni l'indicazione a valutazione urologica e marker (AFP, beta-hCG, LDH)."
      ]
    },
    trauma_scrotale: {
      label: "Trauma scrotale",
      promptRules: [
        "Valutare prioritariamente la continuità della tunica albuginea, la vascolarizzazione del parenchima residuo e la presenza di ematocele o ematomi."
      ]
    },
    massa_varicocele: {
      label: "Tumefazione extratesticolare / Varicocele / Follow-up",
      promptRules: [
        "Distinguere chiaramente la sede (intratesticolare vs extratesticolare); in caso di varicocele riportare il diametro venoso e l'eventuale reflusso alla manovra di Valsalva."
      ]
    }
  }
});
