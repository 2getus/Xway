window.XWAY_TEMPLATES_INDEX.register({
  id: "rm_spalla",
  modality: "RMN",
  label: "RM Spalla (MSK)",
  badge: "Master",
  hasContrast: false,
  defaultReportTemplate: {
    tecnica:
      "Esame RM della spalla [destra / sinistra] eseguito con bobina dedicata sui piani coronale obliquo, sagittale obliquo ed assiale mediante sequenze TSE/FSE DP-pesate (con e senza soppressione del grasso), T1-pesate e T2-pesate.",
    reperti:
      "Cuffia dei rotatori: tendini sovraspinato, infraspinato, piccolo rotondo e sottoscapolare continui, di regolare spessore e intensità di segnale, privi di lesioni a spessore parziale o completo, calcificazioni o segni di tendinopatia significativa. Normale trofismo muscolare dei ventri della cuffia dei rotatori, in assenza di atrofia o infiltrazione adiposa significativa.\n\n" +
      "Capo lungo del bicipite (CLB): regolarmente alloggiato nel solco bicipitale, continuo e di normale calibro e segnale, privo di versamento significativo nella guaina sinoviale o alterazioni dell'ancora bicipitale.\n\n" +
      "Spazio subacromion-deltoideo e articolazione acromion-claveare: assenza di distensione fluida patologica della borsa subacromion-deltoidea (SAD). Regolare morfologia dell'acromion e dell'articolazione acromion-claveare, in assenza di significative alterazioni artrosiche o impronta sul tendine sovraspinato.\n\n" +
      "Articolazione gleno-omerale e cercine glenoideo: conservati i rapporti articolari gleno-omerali e il rivestimento condrale. Nei limiti di un esame eseguito senza mezzo di contrasto intra-articolare, regolare aspetto del cercine glenoideo. Assenza di versamento articolare significativo.\n\n" +
      "Midollare ossea e tessuti molli: regolare intensità di segnale della midollare ossea della testa omerale, della glenoide e della clavicola distale, in assenza di edema osseo post-traumatico o lesioni focali.",
    conclusioni:
      "Esame RM della spalla nei limiti della norma, in assenza di lesioni dei tendini della cuffia dei rotatori, del capo lungo del bicipite o versamento bursale/articolare significativo."
  },
  requiredParameters: [],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Specificare sempre la lateralità (destra/sinistra).",
    "Per i tendini della cuffia dei rotatori (sovraspinato, infraspinato, piccolo rotondo, sottoscapolare), distinguere chiaramente tra tendinopatia/tendinosi, lesione a spessore parziale (specificando versante bursale, articolare o intratendineo ed estensione) e lesione a tutto spessore (riportando ampiezza antero-posteriore e grado di retrazione medio-laterale in mm).",
    "Segnalare sempre l'eventuale atrofia o infiltrazione adiposa dei ventri muscolari (es. secondo Goutallier se marcata).",
    "Descrivere sempre la posizione e il segnale del capo lungo del bicipite (CLB: in sede nel solco, sublussato o lussato medialmente; versamento nella guaina; eventuale tendinopatia del tratto intra-articolare).",
    "In presenza di trauma o instabilità, verificare eventuali lesioni tipo Hill-Sachs (testa omerale postero-laterale), Bankart (cercine antero-inferiore) e ricordare il limite della RM standard senza artro-RM per le lesioni fini del cercine/SLAP."
  ],
  indications: {
    dolore_cuffia: {
      label: "Sospetta lesione cuffia / Impingement",
      promptRules: [
        "Focalizzare prioritariamente su sovraspinato, infraspinato, sottoscapolare, CLB, borsa SAD, morfologia acromiale e articolazione acromion-claveare."
      ]
    },
    instabilita_trauma: {
      label: "Instabilità / Pregressa lussazione / Trauma",
      promptRules: [
        "Evidenziare eventuali lesioni di Hill-Sachs, Bankart/edema osseo glenoideo, integrità dell'ancora bicipitale e versamento articolare."
      ]
    }
  }
});
