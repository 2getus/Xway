window.XWAY_RADS_CATALOG = {
  version: "1.5.1",
  modalities: {
    TC: {
      label: "Tomografia Computerizzata (TC)",
      templates: [
        { id: "angio_tc_aorta_aaii", label: "Angio-TC Aorta / AAII", badge: "Master" },
        { id: "tc_colonna_cervicale", label: "TC Colonna Cervicale", badge: "Master", category: "MSK" },
        { id: "tc_orecchio", label: "TC Orecchio / Rocche Petrose SMDC", badge: "Master" },
        { id: "tc_massiccio_facciale", label: "TC Massiccio Facciale / Seni Paranasali SMDC", badge: "Master" },
        { id: "angio_tc_tep", label: "Angio-TC Torace / TEP (PE-RADS v2026 / Urgenza)", badge: "PE-RADS v2026" },
        { id: "tc_torace_lungrads", label: "TC Torace Screening / Noduli Polmonari (Lung-RADS v2026)", badge: "Lung-RADS v2026" },
        { id: "tc_total_body", label: "TC Total Body con MdC (Encefalo / Torace / Addome / Scheletro)", badge: "Master" },
        { id: "uro_tc", label: "Uro-TC con MdC (Vie Escretrici Alte e Basse)", badge: "Master" },
        { id: "tc_pancreas", label: "TC Pancreas Trifasica con MdC (Massa / Pancreatite / Cisti)", badge: "Pancreas" }
      ]
    },
    ETG: {
      label: "Ecografia (ETG)",
      templates: [
        { id: "eco_addome_completo", label: "Ecografia Addome Completo / Urgenza", badge: "Master" },
        { id: "eco_colica_renale", label: "Ecografia Colica Renale / Apparato Urinario", badge: "Urgenza" },
        { id: "eco_fegato_shearwave", label: "Ecografia Fegato + Elastografia 2D Shear Wave", badge: "2D-SWE" },
        { id: "eco_mammella", label: "Ecografia Mammaria Bilaterale (BI-RADS)", badge: "BI-RADS" },
        { id: "eco_spalla_ginocchio", label: "Ecografia Muscolo-Scheletrica (Spalla / Ginocchio)", badge: "Master", category: "MSK" },
        { id: "eco_vescica_prostata", label: "Ecografia Vescico-Prostatica Sovrapubica (con RPM)", badge: "RPM" },
        { id: "eco_testicolo_scroto", label: "Ecografia Testicolo / Scroto (Urgenza / PS / Massa)", badge: "Urgenza" },
        { id: "ceus_fegato_lirads", label: "CEUS Fegato (LI-RADS CEUS v2027 / TRA v2024)", badge: "LI-RADS CEUS v2027" },
        { id: "eco_sorveglianza_hcc_lirads", label: "Ecografia Sorveglianza HCC (LI-RADS US Surveillance v2024)", badge: "LI-RADS US v2024" }
      ]
    },
    RX: {
      label: "Radiologia Tradizionale (RX)",
      templates: [
        { id: "rx_torace", label: "RX Torace (1P / 2P)", badge: "Master" },
        { id: "rx_addome_vuoto", label: "RX Addome a Vuoto", badge: "Master" },
        { id: "rx_mammografia", label: "Mammografia Bilaterale / DBT (BI-RADS)", badge: "BI-RADS" },
        { id: "rx_bacino", label: "RX Bacino (AP / Proiezioni dedicate)", badge: "Master", category: "MSK" },
        { id: "rx_colonna", label: "RX Colonna (Cervicale / Dorsale / Lombo-Sacrale)", badge: "Master", category: "MSK" },
        { id: "rx_controllo_ortopedico", label: "RX Controllo Ortopedico / Frattura / Mezzi di Sintesi", badge: "Master", category: "MSK" },
        { id: "rx_cistouretrografia_minzionale", label: "RX Cistouretrografia Minzionale (CUM)", badge: "MdC" }
      ]
    },
    RMN: {
      label: "Risonanza Magnetica (RMN)",
      templates: [
        { id: "rm_prostata", label: "RM Prostata Multiparametrica (PI-RADS v2.1)", badge: "PI-RADS v2.1" },
        { id: "rm_fegato", label: "RM Fegato Multiparametrica (LI-RADS)", badge: "LI-RADS" },
        { id: "rm_pancreas", label: "RM Pancreas con MdC e Colangio-RM (Cisti / IPMN / Massa)", badge: "Pancreas" },
        { id: "rm_vescica", label: "RM Vescica Multiparametrica (VI-RADS)", badge: "VI-RADS" },
        { id: "rm_mammella", label: "RM Mammella Bilaterale con MdC (BI-RADS)", badge: "BI-RADS" },
        { id: "rm_encefalo", label: "RM Encefalo (con / senza MdC)", badge: "Master" },
        { id: "rm_colonna", label: "RM Colonna (Cervicale / Dorsale / Lombo-Sacrale)", badge: "Master", category: "MSK" },
        { id: "rm_pelvi_femminile", label: "RM Pelvi Femminile (Utero / Annessi / O-RADS MRI)", badge: "O-RADS" },
        { id: "rm_endometriosi", label: "RM Pelvi Femminile — Endometriosi (DIE / Mappatura Compartimenti)", badge: "Endometriosi" },
        { id: "rm_retto", label: "RM Retto (Stadiazione / Post-Neoadiuvante)", badge: "Master" },
        { id: "rm_colangio", label: "Colangio-RM (MRCP)", badge: "Master" },
        { id: "rm_entero", label: "Entero-RM (MR Enterography)", badge: "ECCO-ESGAR" },
        { id: "rm_bacino", label: "RM Bacino / Anche (MSK)", badge: "Master", category: "MSK" },
        { id: "rm_caviglia", label: "RM Caviglia (MSK)", badge: "Master", category: "MSK" },
        { id: "rm_ginocchio", label: "RM Ginocchio (MSK)", badge: "Master", category: "MSK" },
        { id: "rm_gomito", label: "RM Gomito (MSK)", badge: "Master", category: "MSK" },
        { id: "rm_piede", label: "RM Piede / Avampiede (MSK)", badge: "Master", category: "MSK" },
        { id: "rm_polso_mano", label: "RM Polso / Mano (MSK)", badge: "Master", category: "MSK" },
        { id: "rm_spalla", label: "RM Spalla (MSK)", badge: "Master", category: "MSK" }
      ]
    }
  }
};
