// Archivo genealógico verificado mediante manuscritos y actas originales (1687–1924).
// No DNI, phone numbers, or current street addresses are stored here.
window.FAMILY_DATA = {
  lastUpdated: "2 ene 2027",
  stats: [
    { value: "11", label: "generaciones (1665–2020)" },
    { value: "41", label: "documentos manuscritos visibles" },
    { value: "76+", label: "padrones, actas y protocolos leídos" },
    { value: "17", label: "localidades de origen" },
    { value: "4", label: "Registros Civiles solicitados" },
    { value: "1", label: "Archivo Diocesano enviado" }
  ],

  generationLabels: {
    1: "Gen 1 · Raíz",
    2: "Gen 2 · Padres",
    3: "Gen 3 · Abuelos",
    4: "Gen 4 · Bisabuelos",
    5: "Gen 5 · Tatarabuelos",
    6: "Gen 6 · 3× tatarabuelos",
    7: "Gen 7 · 4× tatarabuelos",
    8: "Gen 8 · 5× tatarabuelos",
    9: "Gen 9 · 6× tatarabuelos",
    10: "Gen 10 · 7× tatarabuelos",
    11: "Gen 11 · 8× tatarabuelos"
  },

  // Ordered direct ancestry slots for the interactive pedigree chart (each generation has 2^(gen-1) slots).
  // Missing slots are rendered as subtle dashed "hueco" placeholders.
  people: [
    // GEN 1
    {
      id: "GEN1-ROOT",
      name: "Raíz familiar (Gen 1)",
      gen: 1,
      branch: "root",
      role: "direct",
      living: true,
      grade: "living",
      lifespan: "Persona viva (Gen 1)",
      birth: "Privado",
      death: "Vivo",
      placesSummary: "Archivo privado",
      father: "GEN2-PAT",
      mother: "GEN2-MAT",
      spouses: [],
      children: [],
      fsSourcesCount: null,
      notes: [
        "Persona raíz de la historia familiar (versión pública anonimizada: las personas vivas no muestran nombre ni fechas).",
        "Por respeto a la privacidad, no se realiza investigación sobre personas vivas."
      ],
      timeline: [],
      sources: []
    },

    // GEN 2
    {
      id: "GEN2-PAT",
      name: "Padre (Gen 2)",
      gen: 2,
      branch: "vidal",
      role: "direct",
      living: true,
      grade: "living",
      lifespan: "Persona viva (Gen 2)",
      birth: "Privado",
      death: "Vivo",
      placesSummary: "Rama paterna (Vidal – Muñoz)",
      father: "P7BH-R2R",
      mother: "P7BC-QXQ",
      spouses: ["GEN2-MAT"],
      children: ["GEN1-ROOT"],
      fsSourcesCount: null,
      notes: ["Datos básicos familiares; no se investiga por ser persona viva."],
      timeline: [],
      sources: []
    },
    {
      id: "GEN2-MAT",
      name: "Madre (Gen 2)",
      gen: 2,
      branch: "roncero",
      role: "direct",
      living: true,
      grade: "living",
      lifespan: "Persona viva (Gen 2)",
      birth: "Privado",
      death: "Viva",
      placesSummary: "Rama materna (Roncero – Romero)",
      father: "P7BH-FRK",
      mother: "P7BH-Q5W",
      spouses: ["GEN2-PAT"],
      children: ["GEN1-ROOT"],
      fsSourcesCount: null,
      notes: ["Datos básicos familiares; no se investiga por ser persona viva."],
      timeline: [],
      sources: []
    },

    // GEN 3 — GRANDPARENTS (ALL 0 SOURCES, REQUESTS SENT!)
    {
      id: "P7BH-R2R",
      name: "José Vidal Sánchez",
      gen: 3,
      branch: "vidal",
      role: "direct",
      grade: "lead",
      lifespan: "1919 – 1990",
      birth: "1919 · San Fernando, Cádiz",
      death: "1990 · San Fernando, Cádiz",
      marriage: "Sin fecha ni lugar documentados aún",
      placesSummary: "San Fernando, Cádiz",
      father: "P71J-8NC",
      mother: "P71G-PMX",
      spouses: ["P7BC-QXQ"],
      children: ["GEN2-PAT"],
      fsSourcesCount: 0,
      hasAlert: false,
      gapReason: "Certificado literal de nacimiento/defunción solicitado al Registro Civil de San Fernando el 1 ene 2027 (correo enviado) para probar sus padres y confirmar los abuelos maternos (candidatos Antonio Sánchez [Cantos|Castro] y María Estudillo Huerta).",
      summary: "Eslabón clave de la rama Vidal: su acta de 1919 probará toda la ascendencia hasta 1748.",
      anecdotes: [
        "Al revisar el padrón manuscrito de 1914 apareció su hermana mayor hasta ahora desconocida: Encarnación Vidal Sánchez, nacida el 1 de abril de 1914 (5 años antes que José)."
      ],
      notes: [
        "Fechas registradas: 1919–1990 en San Fernando.",
        "En el padrón de 1914 descubrimos a su hermana mayor Encarnación Vidal Sánchez (n. 1 abr 1914)."
      ],
      timeline: [
        { year: "1919", text: "Nace en San Fernando, Cádiz.", meta: "Certificado literal solicitado al Registro Civil" },
        { year: "1990", text: "Fallece en San Fernando, Cádiz.", meta: "Certificado literal solicitado al Registro Civil" }
      ],
      sources: []
    },
    {
      id: "P7BC-QXQ",
      name: "Manuela Muñoz Ramos",
      gen: 3,
      branch: "munoz",
      role: "direct",
      grade: "lead",
      lifespan: "1926 – 2005",
      birth: "1926 · Chiclana de la Frontera, Cádiz",
      death: "2005 · Cádiz, Andalucía",
      marriage: "Sin fecha ni lugar documentados aún",
      placesSummary: "Chiclana → Cádiz",
      father: "ORAL-MM",
      mother: "ORAL-LR",
      spouses: ["P7BH-R2R"],
      children: ["GEN2-PAT"],
      fsSourcesCount: 0,
      gapReason: "Padres conocidos por memoria familiar (Manuel Muñoz † <1956 y Leonor Ramos † ~1972); Sin acta directa aún aún. Certificados literales solicitados a Chiclana y Cádiz el 1 ene 2027.",
      summary: "Hueco prioritario: sus certificados literales abrirán las ramas Muñoz y Ramos.",
      notes: ["Nacida en Chiclana de la Frontera (1926) y fallecida en Cádiz (2005)."],
      timeline: [
        { year: "1926", text: "Nace en Chiclana de la Frontera, Cádiz.", meta: "Solicitado literal al Registro Civil de Chiclana (1 ene 2027)" },
        { year: "2005", text: "Fallece en Cádiz.", meta: "Solicitado literal al Registro Civil de Cádiz (1 ene 2027)" }
      ],
      sources: []
    },
    {
      id: "P7BH-FRK",
      name: "Francisco de Paula Roncero Rodríguez",
      gen: 3,
      branch: "roncero",
      role: "direct",
      grade: "lead",
      lifespan: "1921 – 2004",
      birth: "1921 · San Fernando, Cádiz",
      death: "2004 · Puerto Real, Cádiz",
      marriage: "Sin fecha ni lugar documentados aún",
      placesSummary: "San Fernando → Puerto Real",
      father: "P71J-YBZ",
      mother: "P71J-LH5",
      spouses: ["P7BH-Q5W"],
      children: ["GEN2-MAT"],
      fsSourcesCount: 0,
      gapReason: "Sin acta directa aún adjuntas. Solicitado literal de nacimiento (San Fernando, 1921) y de defunción (Puerto Real, 2004) el 1 ene 2027 para probar sus padres y zanjar la edad exacta de Romualdo Roncero Rodríguez.",
      summary: "Su nacimiento de 1921 confirmará la edad real de Romualdo y la filiación hasta 1750.",
      notes: ["Pendiente de confirmar hermanos y fecha de matrimonio mediante certificado literal."],
      timeline: [
        { year: "1921", text: "Nace en San Fernando, Cádiz.", meta: "Solicitado literal al Registro Civil de San Fernando (1 ene 2027)" },
        { year: "2004", text: "Fallece en Puerto Real, Cádiz.", meta: "Solicitado literal al Registro Civil de Puerto Real (1 ene 2027)" }
      ],
      sources: []
    },
    {
      id: "P7BH-Q5W",
      name: "María del Carmen romero sucino",
      gen: 3,
      branch: "romero",
      role: "direct",
      grade: "lead",
      lifespan: "1928 – 2020",
      birth: "1928 · San Fernando, Cádiz",
      death: "2020 · San Fernando, Cádiz",
      marriage: "Sin fecha ni lugar documentados aún",
      placesSummary: "San Fernando, Cádiz",
      father: "ORAL-RR",
      mother: "ORAL-AS",
      spouses: ["P7BH-FRK"],
      children: ["GEN2-MAT"],
      fsSourcesCount: 0,
      gapReason: "Padres conocidos por memoria familiar (Rafael Romero [?Bernal] † ~1989 y Ángela Sucino † [?agosto] 1979); Sin acta directa aún aún. Certificados literales solicitados a San Fernando el 1 ene 2027.",
      summary: "Hueco prioritario: abrirá las ramas Romero y Sucino.",
      notes: ["Nacida en 1928 y fallecida en 2020; pendiente de certificado literal."],
      timeline: [
        { year: "1928", text: "Nace en San Fernando, Cádiz.", meta: "Solicitado literal al Registro Civil de San Fernando (1 ene 2027)" },
        { year: "2020", text: "Fallece en San Fernando, Cádiz.", meta: "Solicitado literal al Registro Civil de San Fernando (1 ene 2027)" }
      ],
      sources: []
    },

    // GEN 4 — GREAT-GRANDPARENTS
    {
      id: "P71J-8NC",
      name: "Juan Vidal Terán",
      gen: 4,
      branch: "vidal",
      role: "direct",
      grade: "proven",
      lifespan: "1884 – fallecido",
      birth: "1884 · San Fernando, Cádiz",
      death: "Fallecido (sin fecha/lugar)",
      occupation: "Barquero (1904, ~1909, 1914)",
      residence: "Casa #26 (1885–86), #255 (1889–94), C/ Constitución #260 (1904), C/ Alcedo #9 (1907–09), #8 (~1909), [?Joaquín] #4 (1914)",
      literacy: "No en 1885–86 → Sí (sabe leer y escribir) desde ~1909 y 1914",
      placesSummary: "San Fernando, Cádiz · Barquero",
      father: "GWJB-MYX",
      mother: "P71J-V39",
      spouses: ["P71G-PMX"],
      children: ["P7BH-R2R", "COL-ENC-1914"],
      fsSourcesCount: 0,
      hasAlert: false,
      gapReason: "Enlace Juan → Ana probado por padrón de 1907–09 («hijo»); enlace Juan → Ramón es probable (faltan acta de nacimiento/bautismo o matrimonio que aclare Benzo → Venso → Belizón).",
      summary: "Barquero de San Fernando; aprendido a leer de adulto. Seguido en 6 padrones seguidos (1885–1914).",
      anecdotes: [
        "Aprendió a leer y escribir de adulto: en los padrones de niño figura como «No», pero desde ~1909 ya firma y sabe leer y escribir («si|si»), a diferencia de sus padres y su esposa.",
        "Heredó el oficio marinero de su padre (Barquero en San Fernando) y vivió a solo cuatro portales de su tía materna Isabel Terán Estudillo en la Calle Alcedo (1907–1909).",
        "Su apellido materno Terán fue un dolor de cabeza para los indexadores modernos: lo transcribieron como «Ferán», «Veran» y hasta «Torres»."
      ],
      notes: [
        "En los índices de padrones su apellido materno Terán aparece deformado como «Ferán» (~1909), «Veran» (1907–09) y «Torres» (1914).",
        "En 1889–90 el índice erróneamente le asignó «8 años, Casado» cuando la tinta dice claramente 5 años, Soltero.",
        "Hijo de Ramón (jornalero/barquero) y Ana Terán Estudillo (de Medina Sidonia); hermano de Encarnación Vidal Terán (~1879)."
      ],
      timeline: [
        { year: "1884", text: "Nace en San Fernando, Cádiz.", meta: "Consistente en 1885–86 (1), 1889–90 (5), 1894 (10), 1904 (20), ~1909 (25)" },
        { year: "1885–86", text: "Vive con sus padres Ramón (Barquero) y Ana, y su hermana Encarnación (5), en Casa #26 (edad 1).", meta: "DGS 004988687, img 245, p. 24" },
        { year: "1889–90", text: "Casa #255 (edad 5, soltero; el índice puso «8, Married»).", meta: "DGS 004988688, img 456, f. 259" },
        { year: "1894", text: "Casa #255, filas 23110–23113 (edad 10, soltero).", meta: "DGS 004988689, img 398 · ARK KNL3-N97" },
        { year: "1904", text: "Calle Constitución #260 (edad 20, soltero, Barquero).", meta: "DGS 004988692, Caja 104, img 549 · ARK KNL7-VKL" },
        { year: "1907–09", text: "Calle Alcedo #9 junto a su madre Ana («hijo»), a 4 puertas de su tía Isabel (Alcedo #1).", meta: "DGS 004988711, imgs 162–163 · ARK KNLH-Q6V" },
        { year: "~1909", text: "Casa #8 con su madre ya viuda (edad 25, soltero, Barquero, alfabetizado «si»).", meta: "DGS 004988690, Caja 103, img 759 · ARK KNLQ-FGH" },
        { year: "1914", text: "Calle [?Joaquín|?San Joaquín] #4 (edad 28, [?Bar]quero, si|si), con esposa Carmen Sanchez Estudillo (25, no|no) e hija Encarnación (n. 1 abr 1914).", meta: "DGS 004988694, img 363, f. 7" }
      ],
      sources: [
        { title: "Padrón San Fernando 1885–86", cite: "DGS 004988687, img 245, p. 24 · KNL9-C43", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRLT-X1S?view=index&lang=fr" },
        { title: "Padrón San Fernando 1889–90", cite: "DGS 004988688, img 456, f. 259 · KNLS-VG4", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRGG-SWG3?view=index&action=view&lang=fr" },
        { title: "Padrón San Fernando 1894", cite: "DGS 004988689, img 398, #255 · KNL3-N97", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRG2-939N?view=index&cc=2015325&lang=fr" },
        { title: "Padrón San Fernando 1904", cite: "DGS 004988692, img 549, Constitución #260 · KNL7-VKL", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRGV-S9R4?view=index&cc=2015325&lang=fr" },
        { title: "Padrón San Fernando 1907–09", cite: "DGS 004988711, imgs 162–163, Alcedo #9 · KNLH-Q6V", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRGL-S9RQ?view=index&lang=fr" },
        { title: "Padrón San Fernando ~1909 (1902–13)", cite: "DGS 004988690, img 759, #8 · KNLQ-FGH", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRGM-9JJS?view=index&lang=fr" },
        { title: "Padrón San Fernando 1914", cite: "DGS 004988694, img 363, f. 7 · KNLW-PZC (hija)", url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RGQ-SS59?view=index&lang=fr" }
      ]
    },
    {
      id: "P71G-PMX",
      name: "Carmen Sánchez Estudillo",
      gen: 4,
      branch: "vidal",
      role: "direct",
      grade: "probable",
      lifespan: "~1889 – fallecida",
      birth: "~1889 (edad 25 en 1914) · San Fernando, Cádiz",
      death: "Fallecida (sin fecha/lugar)",
      literacy: "No (padrón 1914: no|no)",
      placesSummary: "San Fernando, Cádiz",
      father: "LEAD-ASC",
      mother: "LEAD-MEH",
      spouses: ["P71J-8NC"],
      children: ["P7BH-R2R", "COL-ENC-1914"],
      fsSourcesCount: 0,
      hasAlert: false,
      gapReason: "RESUELTO (es Carmen, confirmado por memoria familiar + padrón 1914!). Descartada la pista anterior (José Sánchez Ponce: su Carmen tenía 14 años y era soltera en 1914–19, img 313). Nueva candidata fuerte (~1890): María del Carmen Sánchez Estudillo (4 años en 1894, 004988689/499, casa #20), hija de Antonio Sánchez [Cantos|Castro] (Zapatero) y María Estudillo Huerta. Confirmar con el literal de 1919.",
      summary: "Comparte el segundo apellido «Estudillo» con su suegra Ana Terán Estudillo; nueva candidata de padres de ~1890 hallada en el padrón de 1894.",
      anecdotes: [
        "El padrón manuscrito de 1914 y la memoria familiar confirman su verdadero nombre: Carmen Sánchez Estudillo.",
        "Una pista inicial la vinculó a la familia salinera de José Sánchez Ponce, pero revisar el padrón de 1914–1919 evitó el error: aquella otra Carmen tenía 14 años y seguía soltera en casa de sus padres."
      ],
      notes: [
        "Confirmada como Carmen Sánchez Estudillo en el padrón de 1914.",
        "Candidatos a padres (lead, 1894 img 499, casa #20): Antonio Sánchez [Cantos|Castro] (30, S. Fernando, Zapatero) y María Estudillo Huerta, con hija María del Carmen Sánchez Estudillo (4 años, b. ~1890).",
        "Descartados José Sánchez Ponce y Concepción Estudillo Jarillo: en 1914–19 (004988694/313) su hija Carmen aún tenía 14 años y estaba soltera."
      ],
      timeline: [
        { year: "1889", text: "Año estimado de nacimiento según edad 25 en el padrón de 1914.", meta: "DGS 004988694, img 363" },
        { year: "1914", text: "Vive con Juan Vidal Terán en [?Joaquín] #4; nace su hija Encarnación el 1 abr 1914.", meta: "Registrada como «Carmen Sanchez Estudillo»" }
      ],
      sources: [
        { title: "Padrón San Fernando 1914 (como Carmen)", cite: "DGS 004988694, img 363, f. 7", url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RGQ-SS59?view=index&lang=fr" }
      ]
    },
    {
      id: "P71J-YBZ",
      name: "Romualdo Roncero Rodríguez",
      gen: 4,
      branch: "roncero",
      role: "direct",
      grade: "probable",
      lifespan: "22 may 1881 – fallecido",
      birth: "22 may 1881 (padrón 1889) · San Fernando, Cádiz",
      death: "Fallecido en San Fernando (sin fecha)",
      occupation: "Estudiante (1899) → Jornalero (~1909–12)",
      residence: "Calle Real #1 (1894, 1899), Casa #21 (1904?), Casa #2 (~1909–12), Jardinillo #1 (1914–19)",
      literacy: "No (1889) → Sí (1899 y ~1909–12)",
      placesSummary: "San Fernando, Cádiz · Estudiante → Jornalero",
      father: "G4H8-HZW",
      mother: "LDC1-P5S",
      spouses: ["P71J-LH5"],
      children: ["P7BH-FRK"],
      fsSourcesCount: 1,
      hasAlert: true,
      alertSummary: "Curiosidad documental: en el padrón de 1904 un escribiente anotó «4» años en lugar de 24; su nacimiento real se confirma el 22 de mayo de 1881.",
      gapReason: "Falta acta de nacimiento o matrimonio (1921 de Francisco o boda con Rosario) que explique la deriva de edades tras 1899.",
      summary: "Primer hijo de Francisco y Concepción nacido en San Fernando (1881). Alfabetizado y estudiante en 1899.",
      anecdotes: [
        "En el padrón de 1899 aparece con 18 años como «Estudiante» (sabía leer y escribir, mientras su madre no), pero en 1904 un escribiente le anotó «4» años en lugar de 24 — un curioso lapsus de escritura que hacía parecer que tenía veinte años menos.",
        "A lo largo de su vida los escribientes cambiaron constantemente su apellido «Roncero» por «Romero», incluso en la tinta original del padrón de ~1909–1912."
      ],
      notes: [
        "En 1889 su padre declaró llevar 8 años y 2 meses residiendo en San Fernando; Romualdo nació allí el 22 de mayo de 1881.",
        "Errores de índice recurrentes: «Roumaldo» (1894, 1912), «Ramualdo» (1914–19) y apellido «Romero» en 1889, 1904, 1912 (tinta incluida) y 1914–19.",
        "No aparece ningún niño de 10–12 años llamado Romualdo en ~1909–12 ni en 1914–19, lo que descarta casi por completo un segundo hijo nacido en 1900."
      ],
      timeline: [
        { year: "1881", text: "Nace el 22 de mayo en San Fernando, Cádiz.", meta: "Padrón 1889, DGS 004988687, img 757" },
        { year: "1889", text: "Edad [?8], soltero, no lee aún; familia lleva 8a 2m en San Fernando.", meta: "DGS 004988687, img 757 · ARK KNL9-5JW (idx erróneo «1800»)" },
        { year: "1894", text: "Calle Real #1, edad 11 (índice: «Roumaldo»).", meta: "DGS 004988688, img 856, fila 2716 · ARK KNL3-3RY" },
        { year: "1899", text: "Calle Real, Casilla #1, edad 18, Estudiante, sabe leer y escribir («Si»).", meta: "DGS 004988689, img 824, fila 23453 · ARK KNL3-BR8" },
        { year: "1904", text: "Casa #21: escrito «Romualdo Roncero Rodríguez», edad «4» (¿error por 24?), listado encima de su sobrino Rafael (6).", meta: "DGS 004988691, img 524, fila 3701 · ARK KNL7-CWC" },
        { year: "~1909–12", text: "Casa #2 con su madre viuda y sobrino Rafael (10): escrito «Romualdo Romero Rodríguez», 21, Jornalero, «si».", meta: "DGS 004988693, Caja 104-105, img 334 · ARK KNL7-1P8" },
        { year: "1914–19", text: "Calle Jardinillo #1 con su madre viuda: «[Romualdo|Ramualdo] Romero Rodríguez», idx 25, «Hijo».", meta: "DGS 004988694, img 157 · ARK KNLW-N6W" }
      ],
      sources: [
        { title: "Padrón San Fernando 1889", cite: "DGS 004988687, img 757 · KNL9-5JW (idx erróneo año 1800)", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRLT-DN7?view=index&lang=fr" },
        { title: "Padrón San Fernando 1894 (índice alfabético)", cite: "DGS 004988688, img 856, Real #1 · KNL3-3RY", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRGP-TH?view=index&lang=fr" },
        { title: "Padrón San Fernando 1899", cite: "DGS 004988689, img 824, Real #1 · KNL3-BR8", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRG2-9MRW?view=index&lang=fr" },
        { title: "Padrón San Fernando 1904", cite: "DGS 004988691, img 524, #21 · KNL7-CWC", url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RL1-6HP?view=index&lang=fr" },
        { title: "Padrón San Fernando ~1909–12", cite: "DGS 004988693, img 334, #2 · KNL7-1P8", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRGN-YB8?view=index&lang=fr" },
        { title: "Padrón San Fernando 1914–19", cite: "DGS 004988694, img 157, Jardinillo #1 · KNLW-N6W", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRGQ-S7CR?view=index&lang=fr" }
      ]
    },
    {
      id: "P71J-LH5",
      name: "Rosario Rodríguez Lá",
      gen: 4,
      branch: "roncero",
      role: "direct",
      grade: "probable",
      lifespan: "1888 – fallecida",
      birth: "1888 · San Fernando, Cádiz",
      death: "Fallecida (sin fecha/lugar)",
      placesSummary: "San Fernando, Cádiz",
      father: "P71G-YT3",
      mother: "P71P-44D",
      spouses: ["P71J-YBZ"],
      children: ["P7BH-FRK"],
      fsSourcesCount: 1,
      gapReason: "Padrón de 1894 leído (DGS 004988689/168, Casa 9, apellido escrito «Lá» con tilde; padres Francisco 36 Jornalero Si y Maria Lá Brenes 34 Si). Falta acta de nacimiento o matrimonio para probado.",
      summary: "Hermana de Manuel (1885) y Gerónima (1887); madre de Francisco de Paula Roncero Rodríguez.",
      anecdotes: [
        "Su apellido materno «Lá» (muy poco común en Cádiz, escrito con tilde en la tinta de 1894 e indexado como «Laz» o «Laa») permitió rastrear a su familia materna en San Fernando hasta su abuelo Santiago Lá Baronil (~1835)."
      ],
      notes: ["Hermanos documentados en padrones: Manuel Rodríguez Lá (~1885) y Gerónima Rodríguez Lá (1887)."],
      timeline: [
        { year: "1888", text: "Nace en San Fernando, Cádiz.", meta: "Registro familiar" },
        { year: "1894", text: "Casa #9 con sus padres alfabetizados Francisco Rodríguez Fernández (36, Jornalero) y María Lá Brenes (34), y su hermano Manuel.", meta: "DGS 004988689, img 168" }
      ],
      sources: [
        { title: "Padrón San Fernando 1894 (leído en tinta)", cite: "DGS 004988689, img 168, Casa #9 · apellido escrito «Lá» con tilde", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRG2-9QD3?view=index&cc=2015325" }
      ]
    },

        {
      id: "ORAL-MM",
      name: "Manuel [¿Pascual?] Muñoz",
      gen: 4,
      branch: "munoz",
      role: "direct",
      grade: "probable",
      lifespan: "~1889–1894 – antes de 1956",
      birth: "~1889–1894 · San Fernando, Cádiz (edad 30 en 1919–24)",
      death: "Antes de 1956 (memoria familiar)",
      occupation: "Barbero (confirmado por padre y padrón 1919–24)",
      residence: "Calle Constitución, núm. 302, San Fernando (1919–24)",
      literacy: "No / No (1919–24)",
      placesSummary: "San Fernando · Barbero · C/ Constitución #302",
      father: null,
      mother: null,
      spouses: ["ORAL-LR"],
      children: ["P7BC-QXQ", "COL-ISA-MUN"],
      fsSourcesCount: 0,
      gapReason: "IDENTIDAD CONFIRMADA (Barbero + esposa Leonor Ramos de Chiclana + hija Isabel de Chiclana!). Única brecha: la tinta dice «Pascual Muñoz» y la familia recuerda «Manuel Muñoz» (el literal de 1926 aclarará si era nombre compuesto o error del padrón).",
      summary: "Abuelo materno del padre (pista oral familiar); fallecido antes de 1956.",
      anecdotes: [
        "En el padrón de 1919–1924 (Calle Constitución nº 302) aparece su oficio de Barbero —confirmado por la familia—, su esposa Leonor Ramos y su hija mayor Isabel (3 años, nacida en Chiclana), pero el escribiente lo anotó como «Pascual Muñoz» (e indexado como «Pasenal»): posible nombre compuesto Manuel Pascual o lapsus del padrón."
      ],
      notes: ["Hogar confirmado en el padrón de 1919–24 (Calle Constitución #302); falta el literal de 1926 (Chiclana) para conocer su segundo apellido y padres."],
      timeline: [
        { year: "~1889–94", text: "Nace en San Fernando, Cádiz (edad 30 en 1919–24).", meta: "DGS 004988705/83" },
        { year: "1919–24", text: "Vive en Calle Constitución #302 (Barbero, No/No) con Leonor Ramos (35, Chiclana) e Isabel (3, Chiclana).", meta: "Escrito «Pascual Muñoz» · KNL4-26L" },
        { year: "<1956", text: "Fallece antes de 1956.", meta: "Memoria familiar" }
      ],
      sources: [{ title: "Padrón San Fernando 1919–24 (como Pascual Muñoz)", cite: "DGS 004988705, Caja 107, img 83, Constitución #302 · KNL4-26L", url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RG1-CW8?view=explore&action=view&lang=en&groupId=TH-1951-23187-19691-36" }]
    },
    {
      id: "ORAL-LR",
      name: "Leonor Ramos",
      gen: 4,
      branch: "munoz",
      role: "direct",
      grade: "probable",
      lifespan: "~1884–1889 – ~1972",
      birth: "~1884–1889 · Chiclana de la Frontera, Cádiz (edad 35 en 1919–24)",
      death: "Alrededor de 1972 (memoria familiar)",
      residence: "Calle Constitución, núm. 302, San Fernando (1919–24)",
      literacy: "No / No (1919–24)",
      placesSummary: "Chiclana → San Fernando (C/ Constitución #302)",
      father: null,
      mother: null,
      spouses: ["ORAL-MM"],
      children: ["P7BC-QXQ", "COL-ISA-MUN"],
      fsSourcesCount: 0,
      gapReason: "IDENTIDAD CONFIRMADA (Chiclana + hija Isabel + esposo Barbero en Calle Constitución #302, 1919–24, KNL4-26L!). Falta el literal de 1926 para conocer sus padres.",
      summary: "Abuela materna del padre (pista oral familiar); fallecida alrededor de 1972.",
      anecdotes: [
        "Natural de Chiclana de la Frontera; su hija mayor Isabel nació allí hacia 1916–1921 y luego se instalaron en la Calle Constitución nº 302 de San Fernando, aunque Manuela volvería a nacer en Chiclana en 1926."
      ],
      notes: ["Hogar confirmado en el padrón de 1919–24 (Calle Constitución #302); falta el literal de 1926 (Chiclana) para conocer su segundo apellido y padres."],
      timeline: [
        { year: "~1884–89", text: "Nace en Chiclana de la Frontera, Cádiz (edad 35 en 1919–24).", meta: "DGS 004988705/83" },
        { year: "1919–24", text: "Calle Constitución #302, San Fernando (s/c, No/No), con su esposo Barbero e hija Isabel (3, Chiclana).", meta: "KNL4-26L" },
        { year: "~1972", text: "Fallece alrededor de 1972.", meta: "Memoria familiar" }
      ],
      sources: [{ title: "Padrón San Fernando 1919–24", cite: "DGS 004988705, Caja 107, img 83, Constitución #302 · KNL4-26L", url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RG1-CW8?view=explore&action=view&lang=en&groupId=TH-1951-23187-19691-36" }]
    },
    {
      id: "ORAL-RR",
      name: "Rafael Romero [?Bernal]",
      gen: 4,
      branch: "romero",
      role: "direct",
      grade: "lead",
      lifespan: "¿Mar 1897? – ~1989",
      birth: "Hipótesis: Mar 1897 · San Fernando (Casa #178, 1904)",
      death: "Alrededor de 1989 (memoria familiar)",
      placesSummary: "San Fernando · vecino de Ángela en 1904",
      father: "LEAD-PRM",
      mother: "LEAD-MBM",
      spouses: ["ORAL-AS"],
      children: ["P7BH-Q5W"],
      fsSourcesCount: 0,
      gapReason: "HIPÓTESIS FUERTE (sin probar aún): en el padrón de 1904 (004988691/374) «Rafael Romero Bernal» (7 años, n. mar 1897, hijo de Pedro Romero de Chiclana y María Bernal) vivía en la casa #178, LITERALMENTE al lado de «Ángeles Susino» (#177). Confirmar con el literal de 1928.",
      summary: "Abuelo materno de la madre (pista oral familiar); fallecido alrededor de 1989.",
      anecdotes: [
        "¡Historia de vecinos puerta con puerta! En el padrón de San Fernando de 1904 (004988691/374), Rafael Romero Bernal (7 años) vivía en la Casa nº 178 y su futura esposa Ángela Sucino (6 años) vivía literalmente al lado, en la Casa nº 177.",
        "En 1914–1919 vivía otro Rafael Romero Bernal casi homónimo en San Fernando (hijo de Ana Bernal Marín); el contraste de los padrones permitió separarlos con claridad."
      ],
      notes: ["En ~1918–19 (KNLW-T8G, 004988694/970) Rafael Romero Bernal sigue soltero con su madre viuda María Bernal Marín (62) — ¡cuidado: existe OTRO homónimo en img 384 hijo de Ana Bernal Marín!", "Confirmar vínculo con el literal de 1928."],
      timeline: [{ year: "~1989", text: "Fallece alrededor de 1989.", meta: "Memoria familiar — sin acta todavía" }],
      sources: []
    },
    {
      id: "ORAL-AS",
      name: "Ángela Sucino",
      gen: 4,
      branch: "romero",
      role: "direct",
      grade: "lead",
      lifespan: "¿~1898? – [?ago] 1979",
      birth: "Hipótesis: ~1898 · San Fernando (Casa #177, 1904)",
      death: "[?agosto] de 1979 (memoria familiar)",
      placesSummary: "San Fernando · Pago Herrera",
      father: "KHCB-M2P",
      mother: "LZD2-5N4",
      spouses: ["ORAL-RR"],
      children: ["P7BH-Q5W"],
      fsSourcesCount: 0,
      gapReason: "HIPÓTESIS FUERTE (sin probar aún): en 1904 (004988691/374, #177) y ~1907–08 (004988690/358, Pago Herrera) aparece «Ángeles Susino / Angela Sucino Martinez» (n. ~1898, hija de Juan Sucino Lagostena, Hortelano, y Ana Martinez Vila/Vela), ¡vecina puerta con puerta de Rafael Romero Bernal! Confirmar con el literal de 1928.",
      summary: "Abuela materna de la madre (pista oral familiar); fallecida hacia agosto de 1979.",
      anecdotes: [
        "Creció en el Pago Herrera (San Fernando) como hija de hortelano y en 1904 era vecina puerta con puerta (Casa nº 177) de Rafael Romero Bernal (Casa nº 178).",
        "Si el certificado literal de 1928 confirma su filiación, su rama conecta directamente con una genealogía muy documentada de los Sucino y Lagóstena en San Fernando hasta 1782."
      ],
      notes: ["Candidata principal: Ángela Sucino Martínez (~1898), hija de Juan Antonio Sucino Lagóstena y Ana Martínez Vila.", "Si el literal de 1928 lo confirma, enlaza directamente con los Sucino, Lagóstena, Añino, Almagro, Martínez y Vila.", "Familia de hortelanos documentada en los pagos rurales de San Fernando."],
      timeline: [{ year: "1979", text: "Fallece en [?agosto] de 1979.", meta: "Memoria familiar — sin acta todavía" }],
      sources: []
    },

    // GEN 5 — 2× GREAT-GRANDPARENTS
    {
      id: "GWJB-MYX",
      name: "Ramón Francisco Vidal Benzo",
      gen: 5,
      branch: "vidal",
      role: "direct",
      grade: "proven",
      lifespan: "16 feb 1848 – 1904/09",
      birth: "16 feb 1848 (baut. mismo día) · San Fernando, Cádiz",
      death: "Entre 1904 y 1907–09 · San Fernando, Cádiz",
      occupation: "Barquero (1885–86, 1904) y Jornalero (1889–90, 1894)",
      residence: "Casa #26 (1885–86), #255 (1889–94), Calle Constitución #260 (1904)",
      literacy: "No (1885–86, 1889–90, 1904)",
      placesSummary: "San Fernando, Cádiz · Barquero / Jornalero",
      father: "GWJB-MRP",
      mother: "GWJY-BJ4",
      spouses: ["P71J-V39"],
      children: ["P71J-8NC", "COL-ENC-1879"],
      fsSourcesCount: 1,
      gapReason: "PROVEN (Ramón → Juan Vidal & Margarita Benzo) por nacimiento civil 1848 (DGS 004988696/611, 16 feb 1848 2 AM), que confirma a Fran.co Vidal Propietario de Madrid. Discrepancia: abuela materna escrita «Maria Rodriguez».",
      summary: "Hijo de un carpintero del Arsenal de la Carraca; trabajó como jornalero y barquero en San Fernando.",
      anecdotes: [
        "Su apellido de origen ligur «Benzo» sufrió una mutación espectacular en los padrones manuscritos: los escribientes e índices lo anotaron como «Varco», «Berno», «Venso» y hasta «Belizón» (escrito así en la tinta de 1904)."
      ],
      notes: [
        "Su apellido materno «Benzo» sufrió una deriva espectacular en los padrones: «Varco» (1885–86 idx), «Berno» (1889–90 idx), «Venso» (1894) y «Belizón» (escrito literalmente así en la tinta de 1904).",
        "En 1885–86 el escribiente le anotó «Medina» como lugar de nacimiento, pero en 1889–90, 1894 y 1904 dice San Fernando (coherente con su bautismo de 1848).",
        "Hermanos: Miguel José (1846), Francisco de Asis (1849) y Juana Mª Encarnación (1851–1885)."
      ],
      timeline: [
        { year: "1848", text: "Nace y es bautizado el 16 de febrero en San Fernando.", meta: "Bautismo de 1848" },
        { year: "1885–86", text: "Casa #26, edad 39, Barquero, analfabeto («N.»), junto a Ana (27), Encarnación (5) y Juan (1).", meta: "DGS 004988687, img 245 · escrito [Venso|Benzo|Vero]" },
        { year: "1889–90", text: "Casa #255, edad 43, Jornalero, «N.» (idx: «Berno»).", meta: "DGS 004988688, img 456" },
        { year: "1894", text: "Casa #255, edad 45, Jornalero (escrito [Venso|Benso]).", meta: "DGS 004988689, img 398 · ARK KNL3-N9S" },
        { year: "1904", text: "Calle Constitución #260, edad 58, Barquero, «no» (escrito «Belizón»).", meta: "DGS 004988692, img 549 · ARK KNL7-VKK" },
        { year: "1904–09", text: "Fallece en San Fernando (ausente en 1907–09; Ana figura «Vda» en ~1909).", meta: "Opcional incluido en solicitud al Registro Civil" }
      ],
      sources: [
        { title: "Nacimiento civil 16 feb 1848 (leído en tinta)", cite: "DGS 004988696, img 611 (2 AM) · prueba padres y abuelo Fran.co Vidal Propietario de Madrid", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRG2-SS2N?wc=QD7V-CVB%3A377115001%2C377115002%2C377705201%26cc%3D2015325&cc=2015325&lang=en&i=800" },
        { title: "Padrón San Fernando 1885–86", cite: "DGS 004988687, img 245 · KNL9-C49", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRLT-X1S?view=index&lang=fr" },
        { title: "Padrón San Fernando 1889–90", cite: "DGS 004988688, img 456 · KNLS-VG7", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRGG-SWG3?view=index&action=view&lang=fr" },
        { title: "Padrón San Fernando 1894", cite: "DGS 004988689, img 398 · KNL3-N9S", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRG2-939N?view=index&cc=2015325&lang=fr" },
        { title: "Padrón San Fernando 1904", cite: "DGS 004988692, img 549 · KNL7-VKK", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRGV-S9R4?view=index&cc=2015325&lang=fr" }
      ]
    },
    {
      id: "P71J-V39",
      name: "Ana Terán Estudillo",
      gen: 5,
      branch: "vidal",
      role: "direct",
      grade: "gap",
      lifespan: "~1855–1863 – fallecida",
      birth: "~1855–1863 · Medina Sidonia, Cádiz",
      death: "Fallecida (sin fecha/lugar)",
      residence: "Llegó a San Fernando ~1875 (14a res. en 1889–90; 30a en 1904). C/ Alcedo #9 (1907–09)",
      literacy: "No (1885–86, 1889–90, 1894, 1904, ~1909)",
      placesSummary: "Medina Sidonia → San Fernando",
      father: null,
      mother: null,
      spouses: ["GWJB-MYX"],
      children: ["P71J-8NC", "COL-ENC-1879"],
      fsSourcesCount: 0,
      hasAlert: true,
      alertSummary: "Natural de Medina Sidonia junto a sus hermanos Isabel (~1860) y Antonio (~1862); partidas parroquiales solicitadas al Archivo Diocesano de Cádiz.",
      gapReason: "Consulta enviada al Archivo Histórico Diocesano de Cádiz (1 ene 2027) para localizar sus partidas parroquiales de Medina Sidonia.",
      summary: "Gran descubrimiento de los padrones: nació en Medina Sidonia y se instaló en San Fernando hacia 1875.",
      anecdotes: [
        "El padrón de 1907–1909 reveló un detalle entrañable: ya viuda, Ana vivía con su hijo Juan en la Calle Alcedo nº 9, a solo cuatro portales de su hermana Isabel Terán Estudillo (Calle Alcedo nº 1).",
        "En el padrón de 1889–1890 el índice automático convirtió «Ana Terán Estudillo» en «Ana Tesan Trujillo»."
      ],
      notes: [
        "Los 5 padrones (1885–1909) confirman Medina / Medina Sidonia como lugar de nacimiento.",
        "El padrón de 1907–09 (Alcedo #9) la sitúa a 4 puertas de Isabel Terán Estudillo (Alcedo #1), probando al 100% que eran hermanas.",
        "Errores de índice: «Ana Tesan Trujillo» (1889–90) y «Ana Feran Estudillo» (~1909)."
      ],
      timeline: [
        { year: "~1857–59", text: "Nace en Medina Sidonia, Cádiz.", meta: "Bautismo solicitado al Archivo Diocesano de Cádiz (1 ene 2027)" },
        { year: "~1875", text: "Se traslada a San Fernando (14a res. en 1889–90; 30a en 1904).", meta: "DGS 004988688/456 y 004988692/549" },
        { year: "1885–86", text: "Casa #26 (27 años, Medina, N.).", meta: "DGS 004988687, img 245 · KNL9-C4S" },
        { year: "1889–90", text: "Casa #255 (Medina, 14a res., N.; idx: «Tesan Trujillo»).", meta: "DGS 004988688, img 456" },
        { year: "1894", text: "Casa #255 (37 años, Medina, [?20|?30]a res., N).", meta: "DGS 004988689, img 398 · KNL3-N93" },
        { year: "1904", text: "Calle Constitución #260 (41 años, Medina, 30a res., no).", meta: "DGS 004988692, img 549 · KNL7-VK2" },
        { year: "1907–09", text: "Calle Alcedo #9 con su hijo Juan, a 4 puertas de su hermana Isabel.", meta: "DGS 004988711, img 162 · KNLH-Q6J" },
        { year: "~1909", text: "Casa #8 (54 años, Medina Sidonia, Viuda, no).", meta: "DGS 004988690, img 759 · KNLQ-FG4" }
      ],
      sources: [
        { title: "Padrón San Fernando 1885–86", cite: "DGS 004988687, img 245 · KNL9-C4S", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRLT-X1S?view=index&lang=fr" },
        { title: "Padrón San Fernando 1894", cite: "DGS 004988689, img 398 · KNL3-N93 (sugiere dup GKFV-HG9)", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRG2-939N?view=index&cc=2015325&lang=fr" },
        { title: "Padrón San Fernando 1904", cite: "DGS 004988692, img 549 · KNL7-VK2", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRGV-S9R4?view=index&cc=2015325&lang=fr" },
        { title: "Padrón San Fernando 1907–09", cite: "DGS 004988711, img 162 · KNLH-Q6J", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRGL-SS7D?view=index&lang=fr" },
        { title: "Padrón San Fernando ~1909", cite: "DGS 004988690, img 759 · KNLQ-FG4", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRGM-9JJS?view=index&lang=fr" }
      ]
    },
    {
      id: "G4H8-HZW",
      name: "Francisco Roncero Ortega",
      gen: 5,
      branch: "roncero",
      role: "direct",
      grade: "gap",
      lifespan: "12/13 dic 1849 – 1899/1904",
      birth: "12/13 dic 1849 · Los Barrios, Cádiz",
      death: "Entre 1899 y 1904 · San Fernando, Cádiz",
      occupation: "Empleado (1889, 1899)",
      residence: "Jerez (C/ Molineros 24? 1868) → San Fernando (Calle Real #1, 1894–99)",
      literacy: "Sí (1889, 1899)",
      placesSummary: "Los Barrios → Jerez → San Fernando",
      father: null,
      mother: null,
      spouses: ["LDC1-P5S"],
      children: ["COL-FRA-1875", "COL-LUI-1876", "P71J-YBZ", "COL-CON-1882"],
      fsSourcesCount: 8,
      hasAlert: true,
      alertSummary: "Contraste documental 1868–1874: el ingreso hospitalario de 1869 (Vicente y Ana, carrero de Jerez) y las Quintas de 1874 (Calle Molineros) pertenecían a un homónimo («Romero», no Roncero). Los libros de Los Barrios requieren consulta directa en archivo.",
      gapReason: "Padres aún por documentar; defunción (1899–1904) solicitada al Registro Civil de San Fernando.",
      summary: "Natural de Los Barrios, pasó por Jerez (quintas 1868/1874) y se mudó a San Fernando hacia 1880–81 como empleado.",
      anecdotes: [
        "Durante años tuvo colgado como «hijo» a Rafael (1898), con una brecha imposible de 16 años; leer el padrón manuscrito de 1899 (Casa nº 6) resolvió el misterio: Rafael era en realidad su nieto, hijo de su hija Luisa.",
        "El contraste de las actas originales demostró que el ingreso hospitalario de 1869 en Jerez por oftalmía granulosa y la quinta de 1874 pertenecían a otro hombre (Francisco Romero Ortega, carrero de Jerez)."
      ],
      notes: [
        "Su migración: Los Barrios (1849) → Jerez de la Frontera (donde nacieron Francisco 1875, Luisa 1876 y Concepción 1882) → San Fernando (~1880–81).",
        "Rafael (G4H8-MCZ, 1898) NO era su hijo, sino su nieto (hijo de Luisa). El supuesto bebé Romualdo de 1900 también quedó casi descartado.",
        "Indexado frecuentemente como «Francisco Romero Ortega»."
      ],
      timeline: [
        { year: "1849", text: "Nace el 12 o 13 de diciembre en Los Barrios, Cádiz.", meta: "Padrón 1889: «12 Dicbre 49»; linaje: «13 dic 1849»" },
        { year: "1868", text: "Quintas de Jerez de la Frontera (C/ Molineros 24 — probable homónimo «Romero»).", meta: "Fuente archivo adjunta (29 oct 2025)" },
        { year: "1869", text: "DESCARTADO HOMÓNIMO: hospital de beneficencia en Jerez era de «Fran.co Romero Ortega», carrero de Jerez, padres Vicente y Ana.", meta: "DGS 100604070, img 276 (descartado)" },
        { year: "1874", text: "DESCARTADO HOMÓNIMO: Quintas de Jerez #4 era de «Romero», Calle Molineros.", meta: "DGS 004496972, img 138 (descartado)" },
        { year: "~1880–81", text: "Se traslada a San Fernando (8a 2m res. en 1889; 18a en 1899).", meta: "DGS 004988687/757 y 004988689/824" },
        { year: "1889", text: "Edad 40, Empleado, casado, alfabetizado («Si»).", meta: "DGS 004988687, img 757 · ARK KNL9-5J3" },
        { year: "1894", text: "Calle Real #1 (edad 45).", meta: "DGS 004988688, img 856, fila 2711 · ARK KNL3-3RG" },
        { year: "1899", text: "Calle Real, Casilla #1 (edad 50, Empleado, Si).", meta: "DGS 004988689, img 824, fila 23449 · ARK KNL3-BR4" },
        { year: "1899–1904", text: "Fallece en San Fernando (Concepción figura «Viuda» en 1904).", meta: "Hueco de indexación en archivo; solicitado al Registro Civil" }
      ],
      sources: [
        { title: "Jerez. Quintas 1868", cite: "groupId=M99Z-KWJ", url: "https://familysearch.org/ark:/61903/3:1:3Q9M-CS2G-87HC-D?view=fullText&keywords=Francisco+Romero+Ortega&lang=es&groupId=M99Z-KWJ" },
        { title: "Jerez. Hospital 1869 (DESCARTADO homónimo Romero)", cite: "DGS 100604070/276 · carrero de Jerez, padres Vicente y Ana", url: "https://familysearch.org/ark:/61903/3:1:3QS7-L92H-4S8R?view=fullText&keywords=Francisco+Romero+Ortega&lang=es&groupId=" },
        { title: "Jerez. Quintas 1874", cite: "groupId=M9SW-YZ4", url: "https://familysearch.org/ark:/61903/3:1:9Q97-YSN2-42M?view=fullText&keywords=Francisco+Romero+Ortega&lang=es&groupId=M9SW-YZ4" },
        { title: "Padrón San Fernando 1889", cite: "DGS 004988687, img 757 · KNL9-5J3", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRLT-DN7?view=index&lang=fr" },
        { title: "Padrón San Fernando 1894", cite: "DGS 004988688, img 856 · KNL3-3RG", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRGP-TH?view=index&lang=fr" },
        { title: "Padrón San Fernando 1899", cite: "DGS 004988689, img 824 · KNL3-BR4", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRG2-9MRW?view=index&lang=fr" }
      ]
    },
    {
      id: "LDC1-P5S",
      name: "Mª de la Concepción Rodríguez Pastoriza",
      gen: 5,
      branch: "roncero",
      role: "direct",
      grade: "proven",
      lifespan: "13 dic 1853 – fallecida",
      birth: "13 dic 1853, 9 PM (baut. 17 dic, San Marcos) · Doctor Mercado #13, Jerez",
      death: "Fallecida (tras 1914–19)",
      residence: "Jerez → San Fernando (Calle Real #1, #21, #2, Jardinillo #1)",
      literacy: "No (1889, 1899, 1904, ~1909–12)",
      placesSummary: "Jerez → San Fernando",
      father: "LDQ1-HTJ",
      mother: "LDQ1-CQT",
      spouses: ["G4H8-HZW"],
      children: ["COL-FRA-1875", "COL-LUI-1876", "P71J-YBZ", "COL-CON-1882"],
      fsSourcesCount: 3,
      gapReason: "PROVEN (Concepción → Domingo Rodríguez & Benita Pastoriza) por acta original de nacimiento de 1853 leída en tinta (DGS 005501742, img 873/876).",
      summary: "Natural de Jerez de la Frontera; viuda de Francisco hacia 1899–1904, acogió a su nieto Rafael en 1904 y ~1909–12.",
      anecdotes: [
        "Su acta original de 1853 corrigió la fecha de la línea familiar: nació el 13 de diciembre de 1853 a las 9 de la noche en la Calle Doctor Mercado nº 13 de Jerez (el 17 de diciembre fue su bautismo en San Marcos).",
        "Al enviudar entre 1899 y 1904, acogió en su casa a su nieto pequeño Rafael Rodríguez Roncero (6 años en 1904, 10 años en ~1909–12), lo que llevó al linaje a confundirlo durante años con un hijo suyo.",
        "En el índice del padrón de 1899 su apellido «Pastoriza» quedó transcrito como «Castorena»."
      ],
      notes: [
        "Hermanos en Jerez: Manuel (1847), Luisa (1850–52), Mª Mariana (1852–54) y Rosa (1856)."
      ],
      timeline: [
        { year: "1853", text: "Nace el 13 de diciembre a las 9 PM en Calle Doctor Mercado #13, Jerez (bautizada el 17 dic en San Marcos).", meta: "DGS 005501742, img 873/876 (leída en tinta)" },
        { year: "1889", text: "San Fernando (edad 37, casada, 8a 2m res., No).", meta: "DGS 004988687, img 757" },
        { year: "1894", text: "Calle Real #1 (edad 42).", meta: "DGS 004988688, img 856" },
        { year: "1899", text: "Calle Real #1 (edad 46, No; idx: «Castorena»).", meta: "DGS 004988689, img 824" },
        { year: "1904", text: "Casa #21: Viuda (52), con Francisco (29, Empleado Munl.), Romualdo y su nieto Rafael (6).", meta: "DGS 004988691, img 524 · ARK KNL7-CWH" },
        { year: "~1909–12", text: "Casa #2: Viuda (58, no), con Romualdo (21, Jornalero) y nieto Rafael (10).", meta: "DGS 004988693, img 334" },
        { year: "1914–19", text: "Calle Jardinillo #1: Viuda (idx 60), con su hijo Romualdo (idx 25).", meta: "DGS 004988694, img 157 · ARK KNLW-N67" }
      ],
      sources: [
        { title: "Partida de nacimiento 13 dic 1853 (leída en tinta)", cite: "DGS 005501742, img 873/876 · San Marcos, Doctor Mercado #13", url: "https://familysearch.org/ark:/61903/3:1:3QSQ-G99V-9H7V?cc=2015325&wc=S3PZ-4WP%3A377116601%2C377116602%2C379197701" },
        { title: "Padrón San Fernando 1904", cite: "DGS 004988691, img 524 · KNL7-CWH", url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RL1-6HP?view=index&lang=fr" },
        { title: "Padrón San Fernando ~1909–12", cite: "DGS 004988693, img 334", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRGN-YB8?view=index&lang=fr" },
        { title: "Padrón San Fernando 1914–19", cite: "DGS 004988694, img 157 · KNLW-N67", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRGQ-S7CR?view=index&lang=fr" }
      ]
    },
    {
      id: "P71G-YT3",
      name: "Francisco Rodríguez Fernández",
      gen: 5,
      branch: "roncero",
      role: "direct",
      grade: "probable",
      lifespan: "1858 – fallecido",
      birth: "1858 · San Fernando, Cádiz (27 en 1885–86; 36 en 1894)",
      death: "Fallecido (vivo aún en 1907–09)",
      occupation: "Jornalero (1885–86, 1894)",
      residence: "Casa #3 y 4 (1885–86), Casa #9 (1894), San Fernando",
      literacy: "Sí (1885–86 y 1894)",
      placesSummary: "San Fernando, Cádiz · Jornalero",
      father: null,
      mother: null,
      spouses: ["P71P-44D"],
      children: ["P71J-LH5", "COL-MRL-1885", "COL-GRL-1887"],
      fsSourcesCount: 0,
      gapReason: "Confirmado en padrones de 1885–86, 1894 y 1907–09. Faltan sus padres porque los padrones de San Fernando anteriores a 1885 no están indexados (requiere bautismo ~1858 o matrimonio ~1883–85).",
      summary: "Jornalero alfabetizado de San Fernando; padre de Manuel (~1885), Gerónima (1887) y Rosario (1888) Rodríguez Lá.",
      anecdotes: [
        "En 1885–1886 vivía con su joven esposa María Lá Brenes y su bebé Manuel (2 meses) en la Casa nº 3 y 4 junto a sus suegros Santiago Lá Baronil y Gerónima Brenes Barea; más de veinte años después (1907–1909) seguía viviendo al lado de su cuñado Santiago Laa Brenes."
      ],
      notes: ["Seguido en los padrones de 1885–86 (KNL9-J6T), 1894 (KNL3-CWQ) y 1907–09 (KNLH-9ZZ)."],
      timeline: [
        { year: "1858", text: "Nace en San Fernando, Cádiz.", meta: "Padrones 1885–86 (27) y 1894 (36)" },
        { year: "1885–86", text: "Casa #3 y 4, 27 años, Casado, Jornalero, sabe leer y escribir («Si»), junto a sus suegros.", meta: "DGS 004988687, img 489 · KNL9-J6T" },
        { year: "1894", text: "Casa #9, 36 años, Jornalero, «Si», con María Lá Brenes y sus hijos.", meta: "DGS 004988689, img 168 · KNL3-CWQ" }
      ],
      sources: [
        { title: "Padrón San Fernando 1885–86", cite: "DGS 004988687, img 489, Casa #3 y 4 · KNL9-J6T", url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RLT-6YY?view=explore&cc=2015325" },
        { title: "Padrón San Fernando 1894", cite: "DGS 004988689, img 168, Casa #9 · KNL3-CWQ", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRG2-9QD3?view=index&cc=2015325" }
      ]
    },
    {
      id: "P71P-44D",
      name: "María Lá Brenes",
      gen: 5,
      branch: "roncero",
      role: "direct",
      grade: "probable",
      lifespan: "1860 – fallecida",
      birth: "1860 · San Fernando, Cádiz",
      death: "Fallecida (sin fecha/lugar)",
      literacy: "Sí (1885–86 y 1894)",
      placesSummary: "San Fernando, Cádiz",
      father: "SF-SLB",
      mother: "SF-GBB",
      spouses: ["P71G-YT3"],
      children: ["P71J-LH5"],
      fsSourcesCount: 0,
      gapReason: "PADRES HALLADOS (probable): en el padrón de 1885–86 (004988687/488–489, Casa #3 y 4) vive en la misma casa con sus padres Santiago Lá/Laa Baronil (50, Jornalero) y Gerónima Brenes Barea (44), y puso «Gerónima» a su hija de 1887!",
      summary: "Alfabetizada; sus padres Santiago Lá Baronil y Gerónima Brenes Barea fueron descubiertos en el padrón manuscrito de 1885–86.",
      anecdotes: [
        "En 1885–1886 vivía recién casada con su bebé Manuel (de 2 meses) en la misma Casa nº 3 y 4 que sus padres Santiago Lá Baronil y Gerónima Brenes Barea, y en 1887 puso el nombre «Gerónima» a su hija en honor a su madre.",
        "Tanto ella como su marido Francisco sabían leer y escribir («Si»), algo poco habitual en familias jornaleras de finales del XIX."
      ],
      notes: ["En la captura inicial borrosa parecía 1960; confirmado 1860.", "Su hermano Santiago Laa Brenes (KNLH-975) seguía viviendo junto a Francisco Rodríguez Fernández en 1907–09 (33SQ-GRGL-SSHV)."],
      timeline: [
        { year: "1860", text: "Nace en San Fernando, Cádiz.", meta: "Padrones 1885–86 (25) y 1894 (34)" },
        { year: "1885–86", text: "Casa #3 y 4 junto a su esposo Francisco (27), su bebé Manuel (2 meses) y sus padres Santiago Lá Baronil (50) y Gerónima Brenes Barea (44).", meta: "DGS 004988687, imgs 488–489 · KNL9-J6Y" },
        { year: "1894", text: "Casa #9 con Francisco (36, Jornalero) y sus hijos Manuel y Rosario (escrito «Lá» con tilde).", meta: "DGS 004988689, img 168" }
      ],
      sources: [
        { title: "Padrón San Fernando 1885–86", cite: "DGS 004988687, imgs 488–489, Casa #3 y 4 · KNL9-J6Y", url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RLT-6YY?view=explore&cc=2015325" },
        { title: "Padrón San Fernando 1894", cite: "DGS 004988689, img 168, Casa #9", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRG2-9QD3?view=index&cc=2015325" }
      ]
    },

    // GEN 6 — PARENTS OF MARÍA LÁ BRENES (1885-86 CENSUS + archivo TREE GWJN-S83 / GWJN-SHP)
    {
      id: "SF-SLB",
      fsId: "GWJN-S83",
      name: "Santiago Lá / Laz Baronil",
      gen: 6,
      branch: "roncero",
      role: "direct",
      grade: "probable",
      lifespan: "6 nov 1835 – fallecido",
      birth: "6 nov 1835 · San Fernando, Cádiz (edad 50 en 1885–86)",
      death: "Fallecido (vivo aún en 1902–13, KNLQ-KTP)",
      occupation: "Jornalero (1885–86)",
      residence: "Casa #3 y 4, San Fernando (1885–86)",
      literacy: "No (1885–86)",
      placesSummary: "San Fernando, Cádiz · Jornalero",
      father: "GWJN-MF7", mother: "GWJN-S37",
      spouses: ["SF-GBB"],
      children: ["P71P-44D", "COL-LLB-H2", "COL-SLB-H1"],
      fsSourcesCount: 0,
      gapReason: "Descubierto en el padrón de 1885–86 (004988687/488–489) compartiendo la Casa #3 y 4 con su hija María Lá Brenes; perfil archivo GWJN-S83 desbloquea su padre aragonés Antonio Las Roeyal (1791, Huesca) y sus 6 hermanos (coincidiendo con José María 1832 y Cristóbal en los padrones!).",
      summary: "Jornalero de San Fernando (6 nov 1835), hijo del aragonés Antonio Las Roeyal (Huesca) y padre de María Lá Brenes y 6 hijos más.",
      anecdotes: [
        "¡Misterio lingüístico resuelto! El rarísimo apellido «Lá / Laa / Laz» de San Fernando viene del apellido aragonés «Las» de su padre Antonio Las Roeyal (nacido en 1791 en Balcarra, Huesca), suavizado por el habla andaluza."
      ],
      notes: ["Documentado en los padrones de San Fernando (1885–86) junto a Gerónima Brenes Barea."],
      timeline: [{ year: "1835", text: "Nace el 6 de noviembre en San Fernando.", meta: "archivo GWJN-S83" }, { year: "1885–86", text: "Edad 50, casado, Jornalero, Casa #3 y 4 con Gerónima Brenes Barea (44) y sus hijos.", meta: "DGS 004988687, img 488 · KNL9-J6J" }],
      sources: [{ title: "Padrón San Fernando 1885–86", cite: "DGS 004988687, img 488, Casa #3 y 4 · KNL9-J6J", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRLT-XQF?view=explore&cc=2015325" }]
    },
    {
      id: "SF-GBB",
      fsId: "GWJN-SHP",
      name: "Gerónima Brenes Barea",
      gen: 6,
      branch: "roncero",
      role: "direct",
      grade: "probable",
      lifespan: "1840 – fallecida",
      birth: "1840 · San Fernando, Cádiz (edad 44 en 1885–86)",
      death: "Fallecida (viva aún en 1907–09 con su hijo Santiago)",
      residence: "Casa #3 y 4, San Fernando (1885–86)",
      placesSummary: "San Fernando, Cádiz",
      father: "GWJF-TG1", mother: "GWJF-PPH",
      spouses: ["SF-SLB"],
      children: ["P71P-44D", "COL-LLB-H2", "COL-SLB-H1"],
      fsSourcesCount: 0,
      gapReason: "Descubierta en el padrón de 1885–86 (004988687/488–489) compartiendo la Casa #3 y 4 con María Lá Brenes; perfil archivo GWJN-SHP desbloquea sus padres Juan Brenes Tocino (Puerto Real) y Mª Dolores Barea hasta Gen 8.",
      summary: "Natural de San Fernando (1840); esposa de Santiago Lá Baronil y madre de María Lá Brenes.",
      notes: [],
      timeline: [{ year: "1885–86", text: "Edad 44, casada, Casa #3 y 4 junto a Santiago Lá Baronil y sus hijos.", meta: "DGS 004988687, img 488" }],
      sources: [{ title: "Padrón San Fernando 1885–86", cite: "DGS 004988687, img 488, Casa #3 y 4", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRLT-XQF?view=explore&cc=2015325" }]
    },
    // NEW GEN 7 & GEN 8 IN LÁ / BRENES (HUESCA, ARAGÓN & PUERTO REAL!)
    { id: "GWJN-MF7", name: "Antonio Las Roeyal", gen: 7, branch: "roncero", role: "direct", grade: "lead", lifespan: "1791 – fallecido", birth: "1791 · Valcarca («Balcarra»), Binaced, Huesca, Aragón", placesSummary: "Valcarca (Huesca, Aragón) → San Fernando", father: null, mother: null, spouses: ["GWJN-S37"], children: ["SF-SLB"], fsSourcesCount: 0, gapReason: "Sus hijos José María Laá (1832), Santiago (1835) y Cristóbal (1848) coinciden con los padrones de San Fernando. Nota geográfica: «Balcarra, Huesca» corresponde con toda probabilidad a Valcarca (Binaced, Cinca Medio, Huesca).", summary: "Natural de Valcarca («Balcarra», Huesca, Aragón) en 1791; origen aragonés del apellido «Las / Laá / Lá / Laz» en San Fernando (7 hijos).", anecdotes: ["Trajo desde Aragón (Valcarca, Huesca) el apellido «Las», que en la Bahía de Cádiz acabó escribiéndose «Laá», «Lá» y «Laz» en los padrones del siglo XIX."], notes: [], timeline: [{ year: "1791", text: "Nace en Valcarca («Balcarra»), Huesca, Aragón.", meta: "Referencia histórica (Valcarca, Huesca)" }], sources: [] },
    { id: "GWJN-S37", name: "María Antonia Baronil Cuenca", gen: 7, branch: "roncero", role: "direct", grade: "lead", lifespan: "1801 – fallecida", placesSummary: "San Fernando, Cádiz", father: "GWJN-WQC", mother: "GWJN-4Y8", spouses: ["GWJN-MF7"], children: ["SF-SLB"], fsSourcesCount: 0, summary: "Esposa de Antonio Las Roeyal y madre de 7 hijos en San Fernando (Francisco, Antonio, José María, Santiago, Cristóbal, Manuel y Josefa).", notes: [], timeline: [], sources: [] },
    { id: "GWJN-WQC", name: "Francisco Baronil", gen: 8, branch: "roncero", role: "direct", grade: "lead", lifespan: "~1775 – fallecido", placesSummary: "San Fernando, Cádiz", father: null, mother: null, spouses: ["GWJN-4Y8"], children: ["GWJN-S37"], fsSourcesCount: 0, summary: "Padre de María Antonia Baronil Cuenca (1801) y Francisca Baronil Cuenca (1812–1852).", notes: [], timeline: [], sources: [] },
    { id: "GWJN-4Y8", name: "Josefa Cuenca", gen: 8, branch: "roncero", role: "direct", grade: "lead", lifespan: "~1778 – fallecida", placesSummary: "San Fernando, Cádiz", father: null, mother: null, spouses: ["GWJN-WQC"], children: ["GWJN-S37"], fsSourcesCount: 0, summary: "Madre de María Antonia Baronil Cuenca.", notes: [], timeline: [], sources: [] },
    { id: "GWJF-TG1", name: "Juan Brenes Tocino", gen: 7, branch: "roncero", role: "direct", grade: "proven", lifespan: "~1791–92 – 12 mar 1850", birth: "~1791–92 (58 años en mar 1850) · Puerto Real, Cádiz", death: "12 mar 1850 · San Fernando (Iglesia Mayor, [?enfermedad crónica del hígado])", placesSummary: "Puerto Real → San Fernando (PROBADO 1850)", father: "LHGZ-K3P", mother: "LHGZ-K85", spouses: ["GWJF-PPH"], children: ["SF-GBB"], fsSourcesCount: 1, gapReason: "PROVEN en tinta (12 mar 1850, DGS 004988697/93): prueba a sus padres Miguel Brenes (Conil) y Francisca Tocino (Puerto Real) y corrige su nacimiento a ~1791–92. Nota: el acta dice «viudo de Dolores Romero» (también citada como Mª Dolores Barea).", summary: "Natural de Puerto Real (~1791–92), fallecido en San Fernando el 12 de marzo de 1850; padre de Gerónima Brenes Barea.", anecdotes: ["Su defunción original del 12 de marzo de 1850 (DGS 004988697, img 93) confirmó en tinta el origen de su padre en Conil de la Frontera y el de su madre en Puerto Real, y corrigió su edad a 58 años (~1791–92)."], notes: ["No hizo testamento."], timeline: [{ year: "1850", text: "Fallece el 12 de marzo en San Fernando (58 años, viudo de Dolores Romero).", meta: "DGS 004988697, img 93/1073 (leída en tinta)" }], sources: [{ title: "Defunción civil 12 mar 1850 (Gen 8 probada!)", cite: "DGS 004988697, img 93/1073 · #7 en 12 · 33SQ-GRGM-9LKM", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRGM-9LKM?i=92&cc=2015325" }] },
    { id: "GWJF-PPH", name: "Mª Dolores Barea [¿Romero?]", gen: 7, branch: "roncero", role: "direct", grade: "lead", lifespan: "1802 – fallecida (<1850)", placesSummary: "San Fernando, Cádiz", father: null, mother: null, spouses: ["GWJF-TG1"], children: ["SF-GBB"], fsSourcesCount: 0, summary: "Esposa de Juan Brenes Tocino (ya fallecida antes del 12 mar 1850, donde él figura «viudo de Dolores Romero»).", notes: [], timeline: [], sources: [] },
    { id: "LHGZ-K3P", name: "Miguel Brenes Moreno", gen: 8, branch: "roncero", role: "direct", grade: "proven", lifespan: "~1765 – fallecido", birth: "Natural de Conil de la Frontera, Cádiz", placesSummary: "Conil de la Frontera → Puerto Real (PROBADO 1850)", father: null, mother: null, spouses: ["LHGZ-K85"], children: ["GWJF-TG1"], fsSourcesCount: 1, gapReason: "PROVEN en tinta por defunción de su hijo Juan Brenes (12 mar 1850, DGS 004988697/93: «hijo de Miguel n.l de Conil»).", summary: "Natural de Conil de la Frontera; padre probado de Juan Brenes Tocino (Gen 8 de la rama Rodríguez / Lá / Brenes).", notes: [], timeline: [], sources: [{ title: "Defunción hijo Juan Brenes (12 mar 1850)", cite: "DGS 004988697, img 93/1073 · 33SQ-GRGM-9LKM", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRGM-9LKM?i=92&cc=2015325" }] },
    { id: "LHGZ-K85", name: "Francisca Tocino Guerrero", gen: 8, branch: "roncero", role: "direct", grade: "proven", lifespan: "~1768 – fallecida", birth: "Natural de Puerto Real, Cádiz", placesSummary: "Puerto Real, Cádiz (PROBADA 1850)", father: null, mother: null, spouses: ["LHGZ-K3P"], children: ["GWJF-TG1"], fsSourcesCount: 1, gapReason: "PROVEN en tinta por defunción de su hijo Juan Brenes (12 mar 1850, DGS 004988697/93: «y de Fran.ca Tocino n.l de Puerto R.l»).", summary: "Natural de Puerto Real; madre probada de Juan Brenes Tocino.", notes: [], timeline: [], sources: [{ title: "Defunción hijo Juan Brenes (12 mar 1850)", cite: "DGS 004988697, img 93/1073 · 33SQ-GRGM-9LKM", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRGM-9LKM?i=92&cc=2015325" }] },

    // GEN 6 — 3× GREAT-GRANDPARENTS
    {
      id: "GWJB-MRP",
      name: "Juan Vidal Soler",
      gen: 6,
      branch: "vidal",
      role: "direct",
      grade: "proven",
      lifespan: "~1821 – [24|?21] abr 1851",
      birth: "~1821 (edad 25 en abr 1846) · San Fernando, Cádiz",
      marriage: "Abr 1846 · San Fernando, Cádiz (004988696/220–221)",
      death: "[24|?21] abr 1851 · Patio de Picolo n° [84|?88], Ig.ª Castrense (Tisis pulmonal)",
      occupation: "Calafate (1846, 1848) / Carpintero (1851) del Arsenal de la Carraca",
      placesSummary: "San Fernando · Arsenal de la Carraca",
      father: "GWJY-BH3",
      mother: "GWJB-9MH",
      spouses: ["GWJY-BJ4"],
      children: ["GWJB-MYX", "COL-MJV-1846", "COL-FAV-1849", "COL-JUA-1851"],
      fsSourcesCount: 2,
      gapReason: "PROVEN (Juan → Francisco Vidal & Josefa Soler) por matrimonio de abr 1846 (DGS 004988696/220–221) y defunción de abr 1851 (DGS 004988697/326) leídos en tinta.",
      summary: "Calafate y carpintero en el histórico Arsenal de la Carraca; murió joven (~30 años) de tisis pulmonar.",
      anecdotes: [
        "Trabajó como Calafate y Carpintero en el histórico Arsenal de la Carraca, siguiendo el mismo oficio que su padre Francisco Vidal.",
        "Falleció joven (~30 años) en abril de 1851 en el «Patio de Picolo nº [84|?88]» (Parroquia Castrense) de «Tisis pulmonal» — leer la tinta original confirmó la causa exacta de fallecimiento."
      ],
      notes: [
        "Su hija Juana Vidal Benzo (1851–1885) murió en el Hospital Central de la Sangre de Sevilla (acta ya leída).",
        "Hermanos: Mª Cristina Vidal Soler (GWJB-3M2, 1832) y Francisco Vidal Soler (GWJB-998, 1835)."
      ],
      timeline: [
        { year: "~1821", text: "Nace en San Fernando, Cádiz (edad 25 en abril de 1846).", meta: "DGS 004988696, imgs 220–221" },
        { year: "1846", text: "Se casa en abril con Margarita Benzo García (20 años) en San Fernando.", meta: "DGS 004988696, imgs 220–221 (leído en tinta)" },
        { year: "1846–51", text: "Nacen sus 4 hijos: Miguel José (1846), Ramón Francisco (1848), Francisco de Asís (1849) y Juana (1851).", meta: "Actas de 1846, 1848, 1849 y 1885 leídas" },
        { year: "1851", text: "Fallece el [24|?21] de abril en Patio de Picolo nº [84|?88] de «Tisis pulmonal» (~30 años).", meta: "DGS 004988697, img 326 (leído en tinta)" }
      ],
      sources: [
        { title: "Matrimonio abr 1846 (leído en tinta)", cite: "DGS 004988696, imgs 220–221 · 33SQ-GRG2-91PC", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRG2-91PC?view=fullText&action=view&cc=2015325" },
        { title: "Defunción [24|?21] abr 1851 (leída en tinta)", cite: "DGS 004988697, img 326 · Patio de Picolo, Tisis pulmonal", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRGM-9KQF" }
      ]
    },
    {
      id: "GWJY-BJ4",
      name: "Margarita Benzo García",
      gen: 6,
      branch: "vidal",
      role: "direct",
      grade: "proven",
      lifespan: "~1826 – fallecida",
      birth: "~1826 (20 años en abril de 1846) · San Fernando, Cádiz",
      marriage: "Abr 1846 · San Fernando, Cádiz (con Juan Vidal Soler)",
      death: "Fallecida (tras 1865 si se confirma 2ª unión)",
      placesSummary: "San Fernando, Cádiz",
      father: "GQTR-62T",
      mother: "GQTR-8XL",
      spouses: ["GWJB-MRP", "COL-FVS-1835"],
      children: ["GWJB-MYX", "COL-MJV-1846", "COL-FAV-1849", "COL-JUA-1851", "COL-FVB-1865"],
      fsSourcesCount: 0,
      hasAlert: true,
      alertSummary: "Aparece una 2ª unión con su cuñado Francisco Vidal Soler (GWJB-998, n. 1835) y su hijo Francisco Vidal Benzo (1865). Sin fuentes adjuntas; consultado Antonio Vidal.",
      gapReason: "PROVEN (Margarita → Nicolás Venzo & Mª de la Encarnación García) por matrimonio de abr 1846 (DGS 004988696/220–221). Pendiente confirmar la 2ª unión con el acta de 1865 (GWJB-M8P).",
      summary: "Viuda joven (~25 años) en 1851 con 4 hijos pequeños; pertenece a una familia de 9 hermanos en San Fernando.",
      anecdotes: [
        "Su acta matrimonial de abril de 1846 reveló que tenía 20 años (~1826, nacida hacia 1826), lo que hace mucho más verosímil que tuviera un hijo en 1865 (~39 años) con su cuñado Francisco Vidal Soler."
      ],
      notes: ["Entre sus 9 hermanos hay tres fechados en 1811 y dos en 1820 (posibles gemelos o años aproximados)."],
      timeline: [
        { year: "~1826", text: "Nace en San Fernando, Cádiz (edad 20 en abril de 1846).", meta: "DGS 004988696, imgs 220–221" },
        { year: "1846", text: "Se casa en abril con Juan Vidal Soler en San Fernando.", meta: "DGS 004988696, imgs 220–221" },
        { year: "1851", text: "Enviuda en abril de 1851 con 4 hijos pequeños.", meta: "Defunción de Juan (DGS 004988697/326)" },
        { year: "1865", text: "Posible hijo Francisco Vidal Benzo (GWJB-M8P) con su cuñado Francisco Vidal Soler (GWJB-998) — sin fuentes aún.", meta: "Mensaje enviado a Antonio Vidal (1 ene 2027)" }
      ],
      sources: [
        { title: "Matrimonio abr 1846 (leído en tinta)", cite: "DGS 004988696, imgs 220–221 · edad 20, padres Nicolás Venzo y Mª Encarnación García", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRG2-91PC?view=fullText&action=view&cc=2015325" }
      ]
    },
    {
      id: "LDQ1-HTJ",
      name: "Domingo Rodríguez Abalos",
      gen: 6,
      branch: "roncero",
      role: "direct",
      grade: "proven",
      lifespan: "~1822 – fallecido",
      birth: "~1822 (24 años en agosto de 1846) · Jerez de la Frontera, Cádiz",
      marriage: "15 ago 1846 · Parroquia de San Marcos, Jerez de la Frontera",
      death: "Fallecido (sin fecha/lugar)",
      occupation: "Campo",
      residence: "Calle de la Carne / Calle Doctor Mercado #13 (1853), Jerez",
      placesSummary: "Jerez de la Frontera, Cádiz · Campo",
      father: "G2L2-MZJ",
      mother: "G2L2-6Z4",
      spouses: ["LDQ1-CQT"],
      children: ["LDC1-P5S"],
      fsSourcesCount: 10,
      gapReason: "PROVEN (Domingo → Manuel Rodríguez & Mariana Avalos) por matrimonio de 15 ago 1846 (DGS 005586097/135) y nacimiento de su hija en 1853 (005501742/873).",
      summary: "Trabajador del campo en Jerez de la Frontera; línea muy documentada (1Sin acta directa aún). Variantes: Abalos / Avalo / Ábalos.",
      anecdotes: [
        "En su acta matrimonial original del 15 de agosto de 1846 en la Parroquia de San Marcos figura con 24 años (~1822, nacido hacia 1822), viviendo junto a Benita en la Calle de la Carne."
      ],
      notes: ["Hermanos: Juan (1808–1860), José (1815), Francisco (1819) y Sebastián (1819)."],
      timeline: [
        { year: "~1822", text: "Nace en Jerez de la Frontera (24 años en agosto de 1846).", meta: "DGS 005586097, img 135" },
        { year: "1846", text: "Se casa el 15 de agosto con Benita Pastoriza (27) en San Marcos, Jerez.", meta: "DGS 005586097, img 135/246 (leído en tinta)" },
        { year: "1853", text: "Nace su hija Mª de la Concepción el 13 dic en Calle Doctor Mercado #13.", meta: "DGS 005501742, img 873/876" }
      ],
      sources: [
        { title: "Matrimonio 15 ago 1846 (leído en tinta)", cite: "DGS 005586097, img 135/246 · San Marcos, Jerez", url: "https://www.familysearch.org/ark:/61903/3:1:3QS7-89S6-66WX?view=explore&action=view&cc=2015325" },
        { title: "Nacimiento hija Concepción (13 dic 1853)", cite: "DGS 005501742, img 873/876 · Doctor Mercado #13", url: "https://familysearch.org/ark:/61903/3:1:3QSQ-G99V-9H7V?cc=2015325&wc=S3PZ-4WP%3A377116601%2C377116602%2C379197701" }
      ]
    },
    {
      id: "LDQ1-CQT",
      name: "Benita Pastoriza Guisado",
      gen: 6,
      branch: "roncero",
      role: "direct",
      grade: "proven",
      lifespan: "~1819 – fallecida",
      birth: "~1819 (edad 27 en ago 1846) · Jerez de la Frontera (confirmado en acta de 1846)",
      marriage: "15 ago 1846 · Parroquia de San Marcos, Jerez de la Frontera",
      death: "Fallecida (sin fecha/lugar)",
      placesSummary: "Jerez de la Frontera, Cádiz",
      father: "LDQ1-CH7",
      mother: "LDQ1-CCK",
      spouses: ["LDQ1-HTJ"],
      children: ["LDC1-P5S"],
      fsSourcesCount: 9,
      gapReason: "PROVEN (Benita → Domingo Pastoriza & Luisa Guisado) por matrimonio de 15 ago 1846 (DGS 005586097/135), que además corrige su origen y el de sus padres de «Sevilla» a «Jerez de la Frontera».",
      summary: "Natural de Jerez de la Frontera (confirmada en tinta de 1846); casada en San Marcos en 1846.",
      anecdotes: [
        "En el índice digital de 1852 su apellido «Pastoriza» quedó transcrito como «Benita Parbula».",
        "Su acta matrimonial original de 1846 en la Parroquia de San Marcos indica que tanto ella como sus padres eran naturales de Jerez de la Frontera."
      ],
      notes: ["Hermanas: Francisca (1814–1852) y Francisca (1827)."],
      timeline: [
        { year: "~1819", text: "Nace en Jerez de la Frontera (edad 27 en ago 1846).", meta: "DGS 005586097, img 135/246" },
        { year: "1846", text: "Se casa con Domingo Rodríguez Abalos (15 ago, San Marcos, Jerez).", meta: "DGS 005586097, img 135/246 (leído en tinta)" }
      ],
      sources: [
        { title: "Matrimonio 15 ago 1846 (leído en tinta)", cite: "DGS 005586097, img 135/246 · prueba padres y origen Jerez", url: "https://www.familysearch.org/ark:/61903/3:1:3QS7-89S6-66WX?view=explore&action=view&cc=2015325" }
      ]
    },

    // GEN 7 — 4× GREAT-GRANDPARENTS
    {
      id: "GWJY-BH3",
      name: "Francisco Vidal",
      gen: 7,
      branch: "vidal",
      role: "direct",
      grade: "gap",
      lifespan: "1788 – fallecido",
      birth: "1788 · Madrid (confirmado «natural de Madrid» en 1848 img 611)",
      death: "Fallecido (sin fecha/lugar)",
      occupation: "Calafate en el Arsenal de la Carraca (1846) · Propietario (1848) · Albañil (1852)",
      placesSummary: "Madrid → San Fernando · Calafate / Propietario / Albañil",
      father: "LEAD-AV-1814", mother: null,
      spouses: ["GWJB-9MH"],
      children: ["GWJB-MRP", "COL-MCV-1832", "COL-FVS-1835"],
      fsSourcesCount: 0,
      hasAlert: true,
      alertSummary: "GRAN PISTA (2 sep 1814, Poder especial 005413929/884): «Francisco Vidal», casado en San Fernando, hermano de Manuel Vidal e hijo del difunto D. Antonio Vidal, reclama 500 pesos sobre una casa en Calle de la Cruz Verde, Madrid. Falta confirmar que es el mismo esposo de Josefa Soler.",
      gapReason: "Confirmado «natural de la Villa y Corte de Madrid» (1848 y 22 may 1852, boda de Mª Cristina, 004988697/798). Falta confirmar si el Francisco Vidal del Poder de 1814 (padre D. Antonio Vidal) es el mismo hombre que casó con Josefa Soler.",
      summary: "Calafate del Arsenal de la Carraca, Propietario y Albañil, natural de la Villa y Corte de Madrid; con una extraordinaria pista notarial de 1814 (Calle de la Cruz Verde, Madrid).",
      anecdotes: [
        "Su pista más fascinante es un Poder especial del 2 de septiembre de 1814 ante el escribano de la Armada Cristóval Gómez (005413929/884): firmado de su puño y letra como «Francisco Vidal» (Soldado de Voluntarios distinguidos, casado), apodera a su hermano Manuel Vidal como únicos herederos de su difunto padre D. Antonio Vidal para cobrar un legado de 500 pesos fuertes sobre una casa en la Calle de la Cruz Verde de Madrid (albacea: el Contraste de la plata). Aún falta confirmar que sea el mismo hombre casado con Josefa Soler.",
        "En solo seis años de registros de San Fernando aparece con tres oficios distintos: «Calafate en el Arsenal de la Carraca» (1846), «Propietario natural de Madrid» (1848) y «Albañil natural de la Villa y Corte de Madrid» (boda de Mª Cristina, 1852)."
      ],
      notes: [
        "En 1846 (bautismo de Miguel José, img 244) figura como «Calafate en dicho Arsenal de la Carraca»; en 1848 (img 611) como «Propietario natural de Madrid»; el 22 may 1852 (boda de Mª Cristina, img 798) como «Albañil, natural de la Villa y Corte de Madrid»; en 1856 con domicilio «S. Bruno 4».",
        "Hijos conocidos: Juan (~1821–51), Mª Cristina (1832, m. Valentín Carrillo 22 may 1852) y Francisco (1835, Matriculado de Mar en 1855 y 1858)."
      ],
      timeline: [
        { year: "1788", text: "Nace en Madrid (confirmado en actas de 1848 y 1852).", meta: "DGS 004988696/611 y 004988697/798" },
        { year: "1814", text: "HIPÓTESIS FUERTE (2 sep): otorga Poder especial en San Fernando a su hermano Manuel Vidal como únicos herederos de D. Antonio Vidal (legado en Calle de la Cruz Verde, Madrid).", meta: "DGS 005413929, imgs 884–887 (no nombra esposa — por confirmar!)" },
        { year: "1846", text: "Abuelo paterno de Miguel José (7 jun 1846): «Calafate en dicho Arsenal de la Carraca».", meta: "DGS 004988696, imgs 244–245" },
        { year: "1848", text: "Abuelo paterno de Ramón Francisco (16 feb 1848): «Propietario natural de Madrid».", meta: "DGS 004988696, img 611" },
        { year: "1852", text: "Boda de su hija Mª Cristina con Valentín Carrillo (22 may 1852): «Francisco Bidal, Albañil, natural de la Villa y Corte de Madrid» y «Josefa Soler, natural de esta misma ciudad».", meta: "DGS 004988697, img 798/935" },
        { year: "1855–58", text: "Mencionado en las Quintas/Matrícula de Mar de su hijo Francisco Vidal Soler (S. Bruno 4 en 1856).", meta: "DGS 004995361/157 y 004995365/435" }
      ],
      sources: [
        { title: "Poder especial 2 sep 1814 (pista padre D. Antonio Vidal)", cite: "DGS 005413929, imgs 884–887 · Calle de la Cruz Verde, Madrid", url: "https://www.familysearch.org/ark:/61903/3:1:3QS7-89MF-WFDN?view=fullText&keywords=Francisco%20Vidal%2CMadrid&searchForm=advanced&lang=en" },
        { title: "Bautismo nieto Miguel José (7 jun 1846)", cite: "DGS 004988696, imgs 244–245 · Calafate en la Carraca", url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RG2-928B?view=fullText&keywords=Francisco+Vidal%2CSoler%2CSan+Fernando%2CC%C3%A1diz&searchForm=advanced&lang=en" },
        { title: "Nacimiento nieto Ramón Francisco (16 feb 1848)", cite: "DGS 004988696, img 611 · Propietario natural de Madrid", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRG2-SS2N?wc=QD7V-CVB%3A377115001%2C377115002%2C377705201%26cc%3D2015325&cc=2015325&lang=en&i=800" },
        { title: "Bautismo nieto Francisco de Asís (nov 1849)", cite: "DGS 004988697, img 689 · Parroquia Castrense", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRGM-9GL4?view=fullText&keywords=Francisco+Vidal%2CSoler%2CSan+Fernando%2CC%C3%A1diz&searchForm=advanced&lang=en&groupId=M94X-QQP" },
        { title: "Matrimonio hija Mª Cristina (22 may 1852)", cite: "DGS 004988697, img 798/935 · Albañil, Villa y Corte de Madrid", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRGM-9G4M" },
        { title: "Quinta 1855 / Matrícula 1858 (hijo Francisco)", cite: "DGS 004995361/157 y 004995365/435", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRY6-SDW2?view=fullText&keywords=Francisco+Vidal%2CSoler%2CSan+Fernando&searchForm=advanced&lang=en" }
      ]
    },
    {
      id: "GWJB-9MH",
      name: "Josefa Soler",
      gen: 7,
      branch: "vidal",
      role: "direct",
      grade: "gap",
      lifespan: "1790 – fallecida",
      birth: "1790 · San Fernando, Cádiz",
      death: "Fallecida (sin fecha/lugar)",
      placesSummary: "San Fernando, Cádiz",
      father: null, mother: null,
      spouses: ["GWJY-BH3"],
      children: ["GWJB-MRP", "COL-FVS-1835"],
      fsSourcesCount: 0,
      gapReason: "Padres aún por localizar en archivos parroquiales.",
      summary: "Madre de Juan (1821), Mª Cristina (1832) y Francisco (1835) Vidal Soler.",
      notes: [],
      timeline: [{ year: "1790", text: "Nace en San Fernando, Cádiz.", meta: "Sin acta directa aún" }],
      sources: []
    },
    {
      id: "GQTR-62T",
      name: "D. Nicolás Benzo",
      gen: 7,
      branch: "vidal",
      role: "direct",
      grade: "proven",
      lifespan: "~1769 – 15 may 1843",
      birth: "~1769 (74 años en may 1843) · Sanlúcar de Barrameda, Cádiz",
      death: "15 may 1843 · Calle de Vidal nº 19, San Fernando ([?nephritis|?nefritis])",
      occupation: "Pintor",
      residence: "Calle de Vidal nº 19, San Fernando (1841–1843)",
      placesSummary: "Sanlúcar de Barrameda → San Fernando (C/ Vidal #19)",
      father: "G15H-9C6",
      mother: "G154-4QR",
      spouses: ["GQTR-8XL"],
      children: ["GWJY-BJ4", "COL-JMB-1803", "COL-ABG-1807", "COL-RBG-1808", "COL-DBG-1811", "COL-ANG-1811", "COL-LCB-1811", "COL-JDB-1815", "COL-MBG-1820"],
      fsSourcesCount: 1,
      hasAlert: true,
      alertSummary: "CONFLICTO CRÍTICO CON SAVONA (1843): su propia partida de defunción (15 may 1843, DGS 004988695/339, firmada por su hijo Luís Benzo, misma Calle de Vidal nº 19!) nombra como padres a «D. Antonio Benzo de Sanlúcar [Tintorero|Pintorero] y D.ª Dolores Sánchez de Sanlúcar» — en contraste con la hipótesis tradicional que lo vinculaba a Savona (Italia).",
      gapReason: "Defunción probada en tinta (15 may 1843), pero sus padres entran en contraste con la hipótesis tradicional de Savona (D. Antonio Benzo y D.ª Dolores Sánchez frente a Francisco Benzo y Mª Josefa Vázquez). Requiere bautismo o matrimonio en Sanlúcar.",
      summary: "Pintor natural de Sanlúcar de Barrameda; padre de 9 hijos en San Fernando, fallecido en Calle de Vidal nº 19 el 15 de mayo de 1843.",
      anecdotes: [
        "Su defunción del 15 de mayo de 1843 (DGS 004988695, img 339, firmada por su hijo Luís Benzo en la misma Calle de Vidal nº 19 donde había muerto su esposa en 1841) destapó un giro inesperado: declaró como padres a «D. Antonio Benzo de Sanlúcar [Tintorero|Pintorero] y D.ª Dolores Sánchez de Sanlúcar», abriendo un interesante contraste frente a la tradición que lo situaba en Savona (Italia)."
      ],
      notes: ["No hizo testamento; enterrado en el Cementerio de San Fernando."],
      timeline: [
        { year: "~1769", text: "Nace en Sanlúcar de Barrameda, Cádiz (74 años en may 1843).", meta: "DGS 004988695, img 339" },
        { year: "1843", text: "Fallece el 15 de mayo en Calle de Vidal nº 19 ([?nephritis|?nefritis]), firmando su hijo Luís Benzo.", meta: "DGS 004988695, img 339/599 · N.º 174 (leída en tinta)" }
      ],
      sources: [
        { title: "Defunción civil 15 may 1843 (conflicto padres Savona!)", cite: "DGS 004988695, img 339/599 · N.º 174 · 33S7-9RLT-2C7", url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RLT-2C7?view=fullText&keywords=Nicol%C3%A1s%2CBenzo%2Cmuerto&searchForm=advanced&lang=fr&groupId=M94X-QQZ" }
      ]
    },
    {
      id: "GQTR-8XL",
      name: "D.ª Mª de la Encarnación García Aguilar",
      gen: 7,
      branch: "vidal",
      role: "direct",
      grade: "proven",
      lifespan: "~1779 – 7 sep 1841",
      birth: "~1779 (62 años en sep 1841) · Morón de la Frontera, Sevilla",
      death: "7 sep 1841 · Calle de Vidal nº 19, San Fernando (pneumonitis, cementerio rural)",
      residence: "Calle de Vidal nº 19, San Fernando (1841)",
      placesSummary: "Morón de la Frontera → San Fernando (C/ Vidal #19)",
      father: "GWJY-51Y",
      mother: "GWJY-TJW",
      spouses: ["GQTR-62T"],
      children: ["GWJY-BJ4", "COL-JMB-1803", "COL-ABG-1807", "COL-RBG-1808", "COL-DBG-1811", "COL-ANG-1811", "COL-LCB-1811", "COL-JDB-1815", "COL-MBG-1820"],
      fsSourcesCount: 1,
      gapReason: "PROVEN (Encarnación → D. Simón García & D.ª Gertrudis Aguilar) por defunción civil del 7 sep 1841 leída en tinta (DGS 004988695, img 223/1011, Núm.º 166).",
      summary: "Natural de Morón de la Frontera (Sevilla); madre de 9 hijos en San Fernando, fallecida el 7 de septiembre de 1841.",
      anecdotes: [
        "¡Curiosa coincidencia callejera! Falleció el 7 de septiembre de 1841 viviendo en la «Calle de Vidal nº 19» de San Fernando — cinco años antes de que su hija Margarita se casara con Juan Vidal Soler.",
        "Su partida de defunción (DGS 004988695, img 223, Núm.º 166) fue firmada por su hijo primogénito José M.ª Benzo y probó directamente la Generación 8: D. Simón García (del campo) y D.ª Gertrudis Aguilar, ambos de Morón."
      ],
      notes: ["Falleció de «una pneumonitis», no hizo testamento y fue enterrada en el cementerio rural de San Fernando."],
      timeline: [
        { year: "~1779", text: "Nace en Morón de la Frontera, Sevilla (62 años en sep 1841).", meta: "DGS 004988695, img 223" },
        { year: "1841", text: "Fallece el 7 de septiembre en Calle de Vidal nº 19, San Fernando (pneumonitis), firmando su hijo José M.ª Benzo.", meta: "DGS 004988695, img 223/1011 · Núm.º 166 (leída en tinta)" }
      ],
      sources: [
        { title: "Defunción civil 7 sep 1841 (Gen 8 probada!)", cite: "DGS 004988695, img 223/1011 · Núm.º 166 · 33S7-9RLT-JKK", url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RLT-JKK?cat=koha%3A1123338&view=fullText&lang=fr&groupId=M94X-QQC" }
      ]
    },
    {
      id: "G2L2-MZJ",
      name: "Manuel Rodríguez [del Campo]",
      gen: 7,
      branch: "roncero",
      role: "direct",
      grade: "probable",
      lifespan: "~1785–1790 – fallecido",
      birth: "~1785–1790 · Jerez de la Frontera, Cádiz",
      death: "Fallecido en Jerez (la defunción de 1854 era un homónimo)",
      occupation: "Campo (1846, 1853, 1860)",
      placesSummary: "Jerez de la Frontera · Campo",
      father: "GRFL-WD9",
      mother: "GRFL-8DY",
      spouses: ["G2L2-6Z4"],
      children: ["LDQ1-HTJ", "COL-JRA-1808"],
      fsSourcesCount: 9,
      hasAlert: true,
      alertSummary: "HOMÓNIMO DESCARTADO (1854): la defunción de 21 feb 1854 (004458408/647, D. Manuel Rodríguez, Calle Bizcocheros) y sus padres (GRFL-WD9 y GRFL-8DY «Inés Ramírez de Perez») pertenecen a otro hombre. Tu antepasado real siempre figuró como «del Campo».",
      gapReason: "Confirmado como padre de Domingo (1846) y Juan (1860), profesión «del Campo». Sus padres reales siguen desconocidos tras descartar el homónimo de 1854.",
      summary: "Trabajador del campo en Jerez de la Frontera, esposo de Mariana Ábalos Romero.",
      anecdotes: [
        "¡Trampa de homónimo + OCR histórico! Una defunción de 1854 de un homónimo pertenecía a «D. Manuel Rodríguez» (con tratamiento de Don, hijo de un Empleado y de «D.ª Inés Ramírez de Jerez»). El OCR leyó «de Jerez» como «de Perez» y generó una madre fantasma en Generación 9. Tu antepasado real siempre figuró como trabajador «del Campo»."
      ],
      notes: ["Su defunción real no está indexada en Jerez 1846–1875 (cc=2015325)."],
      timeline: [
        { year: "~1785–90", text: "Nace en Jerez de la Frontera (coherente con su hijo Juan, n. ~1808).", meta: "Estimado por defunción de Juan (1860, 52 años)" },
        { year: "1846", text: "Nombrado padre del contrayente Domingo Rodríguez (profesión: Campo).", meta: "DGS 005586097, img 135/246" },
        { year: "1855", text: "Abuelo paterno en el nacimiento de su nieto Sebastián Rodríguez Muñoz en Jerez.", meta: "DGS 005586097 / img 442 · 6T56-LLY7" }
      ],
      sources: [
        { title: "Matrimonio hijo Domingo (15 ago 1846)", cite: "DGS 005586097, img 135/246 · Jerez, Campo", url: "https://www.familysearch.org/ark:/61903/3:1:3QS7-89S6-66WX?view=explore&action=view&cc=2015325" },
        { title: "Defunción hijo Juan (1860)", cite: "DGS 005158773, img 619 · 52 años", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GY1Q-9G4M" }
      ]
    },
    {
      id: "G2L2-6Z4",
      name: "Mariana Ábalos Romero",
      gen: 7,
      branch: "roncero",
      role: "direct",
      grade: "probable",
      lifespan: "~1785–1790 – fallecida",
      birth: "~1785–1790 · Jerez de la Frontera, Cádiz",
      death: "Fallecida en Jerez de la Frontera (sin fecha indexada)",
      placesSummary: "Jerez de la Frontera, Cádiz",
      father: "GZ71-F6J",
      mother: "GZ71-XYD",
      spouses: ["G2L2-MZJ"],
      children: ["LDQ1-HTJ", "COL-JRA-1808"],
      fsSourcesCount: 8,
      hasAlert: true,
      alertSummary: "CONFIRMADO IMPOSIBLE: la defunción de Juan (1860, img 619) dice claramente 52 años (~1808). Mariana debió nacer ~1785–1790 (no ~1796). Su defunción no está indexada en Jerez cc=2015325.",
      gapReason: "Confirmada como madre de Domingo (1846), Juan (1860) y abuela de Sebastián Rodríguez Muñoz (1855). Falta su defunción/bautismo para fijar el año exacto de nacimiento.",
      summary: "Natural de Jerez de la Frontera; hija de Domingo Ábalos y Sebastiana Romero García (que nos abre la Gen 9).",
      anecdotes: [
        "Su hijo mayor Juan Rodríguez de Avalo murió en 1860 con 52 años (~1808), lo que demostró que Mariana debió nacer hacia 1785–1790."
      ],
      notes: ["También registrada como «Mariana Abalo»."],
      timeline: [
        { year: "~1785–90", text: "Nace en Jerez de la Frontera.", meta: "Consistente con hijo Juan (~1808)" },
        { year: "1846", text: "Nombrada madre de Domingo Rodríguez en su boda en San Marcos.", meta: "DGS 005586097, img 135/246" },
        { year: "1855", text: "Abuela paterna de Sebastián Rodríguez Muñoz en Jerez.", meta: "Nacimientos 1855, img 442/1024 · 6T56-LLY7" }
      ],
      sources: [
        { title: "Matrimonio hijo Domingo (15 ago 1846)", cite: "DGS 005586097, img 135/246", url: "https://www.familysearch.org/ark:/61903/3:1:3QS7-89S6-66WX?view=explore&action=view&cc=2015325" },
        { title: "Nacimiento nieto Sebastián (1855)", cite: "Jerez Nacimientos 1855, img 442/1024 · 6T56-LLY7", url: "https://www.familysearch.org/ark:/61903/3:1:3QS7-L99V-9WP4" }
      ]
    },
    {
      id: "LDQ1-CH7",
      name: "Domingo Pastoriza",
      gen: 7,
      branch: "roncero",
      role: "direct",
      grade: "probable",
      lifespan: "~1790 – 1846/1852",
      birth: "~1790 · Jerez de la Frontera, Cádiz (corregido: NO Sevilla!)",
      death: "Entre 15 ago 1846 y 12 nov 1852 · Jerez de la Frontera",
      occupation: "Campo",
      placesSummary: "Jerez de la Frontera, Cádiz · Campo",
      father: null, mother: null,
      spouses: ["LDQ1-CCK"],
      children: ["LDQ1-CQT"],
      fsSourcesCount: 2,
      gapReason: "ORIGEN CORREGIDO: las actas de 1846 y 1852 demuestran que era natural de Jerez de la Frontera (NO Sevilla), vivo el 15 ago 1846 y difunto el 12 nov 1852. Sus padres requieren revisar defunciones de Jerez 1847–51 sin indexar o la Parroquia de San Marcos.",
      summary: "Trabajador del campo natural de Jerez de la Frontera; padre de Fancisca (1814–52), Benita (1819) y Francisca (1827).",
      notes: ["Vivo en la boda de Benita (15 ago 1846, 005586097/135) y ya difunto en la defunción de Francisca (12 nov 1852, 005158466/604)."],
      timeline: [
        { year: "~1790", text: "Nace en Jerez de la Frontera, Cádiz.", meta: "Confirmado por actas de 1846 y 1852" },
        { year: "1846–52", text: "Fallece entre el 15 ago 1846 y el 12 nov 1852 en Jerez.", meta: "DGS 005586097/135 y 005158466/604" }
      ],
      sources: [
        { title: "Matrimonio hija Benita (15 ago 1846)", cite: "DGS 005586097, img 135/246 · Jerez, Campo", url: "https://www.familysearch.org/ark:/61903/3:1:3QS7-89S6-66WX?view=explore&action=view&cc=2015325" },
        { title: "Defunción hija Francisca (12 nov 1852)", cite: "DGS 005158466, img 604/667 · Jerez, difunto", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GYYM-9PNS?view=explore&action=view&cc=2015325" }
      ]
    },
    {
      id: "LDQ1-CCK",
      name: "Luisa Guisado",
      gen: 7,
      branch: "roncero",
      role: "direct",
      grade: "probable",
      lifespan: "~1790 – fallecida",
      birth: "~1790 · Jerez de la Frontera, Cádiz (corregido: NO Sevilla!)",
      death: "Fallecida (sin fecha indexada)",
      placesSummary: "Jerez de la Frontera, Cádiz",
      father: null, mother: null,
      spouses: ["LDQ1-CH7"],
      children: ["LDQ1-CQT"],
      fsSourcesCount: 2,
      gapReason: "ORIGEN CORREGIDO: las actas de 1846 y 1852 demuestran que era natural de Jerez de la Frontera (NO Sevilla). Sus padres requieren registros parroquiales de Jerez (San Marcos).",
      summary: "Natural de Jerez de la Frontera; esposa de Domingo Pastoriza y madre de Benita Pastoriza Guisado.",
      notes: ["Indexada erróneamente como «Gursado» en la defunción de su hija de 1852."],
      timeline: [{ year: "~1790", text: "Nace en Jerez de la Frontera, Cádiz.", meta: "Confirmado por actas de 1846 y 1852" }],
      sources: [
        { title: "Matrimonio hija Benita (15 ago 1846)", cite: "DGS 005586097, img 135/246 · Jerez", url: "https://www.familysearch.org/ark:/61903/3:1:3QS7-89S6-66WX?view=explore&action=view&cc=2015325" },
        { title: "Defunción hija Francisca (12 nov 1852)", cite: "DGS 005158466, img 604/667 · Jerez", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GYYM-9PNS?view=explore&action=view&cc=2015325" }
      ]
    },

    // GEN 5 CANDIDATOS DE CARMEN SÁNCHEZ ESTUDILLO (PADRÓN 1894)
    { id: "LEAD-ASC", name: "Antonio Sánchez Cantos", fsId: "GQWZ-2S5", gen: 5, branch: "vidal", role: "direct", grade: "lead", lifespan: "~1864 – fallecido", birth: "~1864 · San Fernando, Cádiz (30 años en 1894)", marriage: "~1887 · San Fernando", occupation: "Zapatero (1894)", literacy: "Sí (1894)", residence: "Casa #20 → mudó en 1895 a C/ Real nº [255|235], San Fernando", placesSummary: "San Fernando · Zapatero (Padrón 1894 leído!)", father: "P4WP-P3B", mother: "LLS3-CMR", spouses: ["LEAD-MEH"], children: ["P71G-PMX"], fsSourcesCount: 1, gapReason: "Padrón de 1894 leído en tinta (DGS 004988689, img 499, Casa #20, 7378–7403): zapatero alfabetizado con María Estudillo Huerta y 4 hijos (incl. Mª del Carmen, 1 año). Confirmar salto Gen 3→4 con el literal de 1919.", summary: "Zapatero alfabetizado de San Fernando; padre candidato de Mª del Carmen Sánchez Estudillo (~1893) y de sus hermanos Antonio, José y Diego.", anecdotes: ["El Padrón de 1894 (img 499, nº 7378–7403) conserva una nota marginal que revela que la familia se mudó en 1895 a la Calle Real nº [255|235]."], notes: ["En 1894 figuran sus hijos Antonio (7), José (5), Diego (3) y Mª del Carmen (1)."], timeline: [{ year: "1894", text: "Casa #20, 30 años, Casado, Zapatero, sabe leer y escribir (S.), con María Estudillo Huerta (28) y 4 hijos; nota marginal «95 - Mudó á Real n.º [255|235]».", meta: "DGS 004988689, img 499/973 · KNL3-VL2 (leído en tinta)" }], sources: [{ title: "Padrón San Fernando 1894 (Casa #20)", cite: "DGS 004988689, img 499/973 · nº 7378–7403 · 33S7-9RG2-YHB", url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RG2-YHB?cc=2015325" }] },
    { id: "P4WP-P3B", name: "Antonio Sánchez del Río", gen: 6, branch: "vidal", role: "direct", grade: "lead", lifespan: "~1840 – <1889", death: "Fallecido antes de 1889 (esposa viuda en Padrón 1889)", marriage: "~1865 · San Fernando", placesSummary: "San Fernando, Cádiz († <1889)", father: "P4W5-JCB", mother: "P4W5-ZPG", spouses: ["LLS3-CMR"], children: ["LEAD-ASC"], fsSourcesCount: 0, summary: "Esposo de Rafaela Cantos Carmona (ya viuda en 1889 en Calle Amargura nº 6) y padre de Antonio, Salvador, Esteban y Manuel Sánchez Cantos.", notes: [], timeline: [], sources: [] },
    { id: "LLS3-CMR", name: "Rafaela Cantos Carmona", gen: 6, branch: "vidal", role: "direct", grade: "lead", lifespan: "~1844 – fallecida (>1904)", birth: "~1844 · San Fernando, Cádiz (45 años en 1889)", marriage: "~1865 · San Fernando", literacy: "No (1889)", residence: "Calle Amargura nº 6, 3er distrito, San Fernando (1889)", placesSummary: "San Fernando · C/ Amargura nº 6 (Padrón 1889!)", father: "LLS3-7FF", mother: "LLS3-7LK", spouses: ["P4WP-P3B"], children: ["LEAD-ASC"], fsSourcesCount: 2, gapReason: "Padrón de 1889 leído en tinta (DGS 004988687, img 906/985, Calle Amargura nº 6); pendiente de literal de 1919 para el salto Gen 3→4.", summary: "Natural de San Fernando; ya viuda en 1889 en la Calle Amargura nº 6 junto a sus hijos jornaleros Salvador (22), Esteban (20) y Manuel (16).", anecdotes: ["En el Padrón de 1889 (Calle Amargura nº 6) vive como viuda junto a tres hermanos menores de Antonio Sánchez Cantos (Salvador, Esteban y Manuel), todos jornaleros."], notes: [], timeline: [{ year: "1889", text: "Calle Amargura nº 6 (3er distrito), 45 años, San Fernando, Viuda, con sus hijos Salvador (22), Esteban (20) y Manuel (16), jornaleros.", meta: "DGS 004988687, img 906/985 · KNLS-MWW (leído en tinta)" }], sources: [{ title: "Padrón San Fernando 1889 (C/ Amargura nº 6)", cite: "DGS 004988687, img 906/985 · 33SQ-GRLT-NKZ", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRLT-NKZ?cc=2015325" }] },
    { id: "P4W5-JCB", name: "Antonio Sánchez", gen: 7, branch: "vidal", role: "direct", grade: "lead", lifespan: "~1815 – fallecido", placesSummary: "San Fernando (pista Sánchez)", father: null, mother: null, spouses: ["P4W5-ZPG"], children: ["P4WP-P3B"], fsSourcesCount: 0, summary: "Padre de Antonio Sánchez del Río.", notes: [], timeline: [], sources: [] },
    { id: "P4W5-ZPG", name: "María del Río", gen: 7, branch: "vidal", role: "direct", grade: "lead", lifespan: "~1818 – fallecida", placesSummary: "San Fernando (pista Sánchez)", father: null, mother: null, spouses: ["P4W5-JCB"], children: ["P4WP-P3B"], fsSourcesCount: 0, summary: "Madre de Antonio Sánchez del Río.", notes: [], timeline: [], sources: [] },
    { id: "LLS3-7FF", name: "Antonio Cantos", gen: 7, branch: "vidal", role: "direct", grade: "lead", lifespan: "~1810 – fallecido", marriage: "~1843 · San Fernando", placesSummary: "San Fernando (pista Sánchez)", father: null, mother: null, spouses: ["LLS3-7LK"], children: ["LLS3-CMR"], fsSourcesCount: 0, summary: "Padre de Rafaela Cantos Carmona (3 hijos).", notes: [], timeline: [], sources: [] },
    { id: "LLS3-7LK", name: "Josefa Carmona Macías", gen: 7, branch: "vidal", role: "direct", grade: "lead", lifespan: "1810 – fallecida", marriage: "~1843 · San Fernando", placesSummary: "San Fernando (pista Sánchez)", father: null, mother: null, spouses: ["LLS3-7FF"], children: ["LLS3-CMR"], fsSourcesCount: 0, summary: "Madre de Rafaela Cantos Carmona.", notes: [], timeline: [], sources: [] },
    { id: "LEAD-MEH", name: "María Estudillo Huertas", fsId: "LTRB-YH8", gen: 5, branch: "vidal", role: "direct", grade: "lead", lifespan: "5 mar 1865 – 25 feb 1905", birth: "5 mar 1865 · San Fernando, Cádiz", death: "25 feb 1905 · San Fernando, Cádiz", residence: "Casa #20, San Fernando (1894)", placesSummary: "San Fernando (1865–1905 · pista)", father: "LTRB-VG8", mother: "M8J5-C87", spouses: ["LEAD-ASC"], children: ["P71G-PMX"], fsSourcesCount: 2, gapReason: "Pista sólida en los padrones de 1885, 1889–90 y 1894: madre de Carmen Sánchez Estudillo (1890). Confirmar con literal de 1919.", summary: "Natural de San Fernando (1865–1905); hija de Diego Estudillo Ortiz y María Huertas Torrejón.", anecdotes: ["Los padrones de San Fernando conectan directamente con sus padres en Gen 6 (Diego Estudillo Ortiz y María Huertas Torrejón) y abuelos en Gen 7 (incluyendo el apellido italiano «Bebelagua / Bevilacqua»)."], notes: [], timeline: [{ year: "1865", text: "Nace el 5 de marzo en San Fernando.", meta: "Registro de San Fernando" }, { year: "1905", text: "Fallece el 25 de febrero en San Fernando (39 años).", meta: "Registro de San Fernando" }], sources: [{ title: "Padrón San Fernando 1894", cite: "DGS 004988689, img 499, Casa #20", url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RG2-YHB?view=index&personArk=%2Fark%3A%2F61903%2F1%3A1%3AKNL3-VLR&action=view&cc=2015325" }] },
    { id: "LTRB-VG8", name: "Diego Estudillo Ortiz", gen: 6, branch: "vidal", role: "direct", grade: "lead", lifespan: "5 dic 1837 – 23 feb 1901", birth: "5 dic 1837 · San Fernando", death: "23 feb 1901 · San Fernando", marriage: "~1857 · San Fernando", occupation: "Salinero (Padrón 1885)", residence: "Casa #22, San Fernando (1885)", placesSummary: "San Fernando · Salinero (Padrón 1885 leído!)", father: "LTRB-YCG", mother: "LTRB-YRN", spouses: ["M8J5-C87"], children: ["LEAD-MEH"], fsSourcesCount: 3, gapReason: "Padrón de 1885 leído en tinta (Casa #22, img 265/368); marcado «Pista» en el abanico hasta que el literal de 1919 confirme el salto Gen 3→4.", summary: "Salinero natural de San Fernando (1837–1901); padre de María Estudillo Huertas y 7 hijos más.", anecdotes: ["En el Padrón de San Fernando de 1885 (Casa nº 22, img 265/368) consta con 48 años, nacido el 5 de diciembre, casado, de oficio salinero, junto a María Huerta Torrejón (45) y sus hijos Diego (26, también salinero), Joaquín (12) y Alfonso (4) — y en la Casa nº 20 de la misma página vivían los Lagóstena."], notes: [], timeline: [{ year: "1885", text: "Casa #22, 48 años (5 dic), San Fernando, Casado, Salinero, con María Huerta Torrejón y 3 hijos varones.", meta: "Padrón 1885, img 265/368 (leído en tinta)" }], sources: [{ title: "Padrón San Fernando 1885 (Casa #22)", cite: "cc=2015325 · Padrón 1885, img 265/368 · 33S7-9RPM-9JPH", url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RPM-9JPH?cc=2015325&i=264" }] },
    { id: "M8J5-C87", name: "María Huertas Torrejón", gen: 6, branch: "vidal", role: "direct", grade: "lead", lifespan: "6 mar 1840 – fallecida", birth: "6 mar 1840 · San Fernando", marriage: "~1857 · San Fernando", residence: "Casa #22, San Fernando (1885)", placesSummary: "San Fernando · Padrón 1885 leído!", father: "L8S4-1VW", mother: "KVL5-65K", spouses: ["LTRB-VG8"], children: ["LEAD-MEH"], fsSourcesCount: 1, gapReason: "Padrón de 1885 leído en tinta (Casa #22, img 265/368); pendiente de literal de 1919 para el salto Gen 3→4.", summary: "Natural de San Fernando (n. 6 mar 1840), esposa del salinero Diego Estudillo Ortiz.", notes: [], timeline: [{ year: "1885", text: "Casa #22, 45 años (6 marzo), casada con Diego Estudillo Ortiz.", meta: "Padrón 1885, img 265/368 (leído en tinta)" }], sources: [{ title: "Padrón San Fernando 1885 (Casa #22)", cite: "cc=2015325 · Padrón 1885, img 265/368 · 33S7-9RPM-9JPH", url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RPM-9JPH?cc=2015325&i=264" }] },
    { id: "LTRB-YCG", name: "Diego Estudillo Bebelagua", gen: 7, branch: "vidal", role: "direct", grade: "lead", lifespan: "1803 – fallecido", placesSummary: "San Fernando · Apellido «Bevilacqua» (pista)", father: "LYVG-MVX", mother: "LYVG-MV5", spouses: ["LTRB-YRN"], children: ["LTRB-VG8"], fsSourcesCount: 0, summary: "Padre de Diego Estudillo Ortiz (6 hijos en San Fernando); hijo de Alonso Estudillo y Joaquina Bebelagua Pérez.", anecdotes: ["«Bebelagua» (del italiano Bevilacqua) suma otro rastro ligur/italiano en las familias de San Fernando."], notes: [], timeline: [], sources: [] },
    { id: "LYVG-MVX", name: "Alonso Estudillo", gen: 8, branch: "vidal", role: "direct", grade: "lead", lifespan: "1770 – fallecido", birth: "Natural de Medina Sidonia, Cádiz (Acta 1842)", placesSummary: "Medina Sidonia → San Fernando (Acta 1842!)", father: null, mother: null, spouses: ["LYVG-MV5"], children: ["LTRB-YCG"], fsSourcesCount: 1, gapReason: "Probado en tinta como natural de Medina Sidonia y esposo de Joaquina Bevelagua (23 oct 1842, 004988695/600); marcado «Pista» hasta que el literal de 1919 confirme el salto Gen 3→4.", summary: "Natural de Medina Sidonia; padre probado en tinta (1842) de los Estudillo Bebelagua en San Fernando.", anecdotes: ["El acta de nacimiento de su nieta Ildefonsa (23 oct 1842, Calle Real nº 164, DGS 004988695 img 600) desveló que Alonso Estudillo era natural de Medina Sidonia — otro salto Medina Sidonia → San Fernando en tu rama paterna."], notes: [], timeline: [{ year: "1842", text: "23 oct: nombrado abuelo materno natural de Medina Sidonia junto a Joaquina Bevelagua (San Fernando).", meta: "DGS 004988695, img 600/1011 · Nº 444 (leído en tinta)" }], sources: [{ title: "Nacimiento nieta Ildefonsa 23 oct 1842 (Calle Real nº 164)", cite: "DGS 004988695, img 600/1011 · Nº 444 · 33S7-9RLT-LSJ", url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RLT-LSJ?cc=2015325&i=599" }] },
    { id: "LYVG-MV5", name: "Joaquina Bebelagua Pérez", gen: 8, branch: "vidal", role: "direct", grade: "lead", lifespan: "~1778 – 5 sep 1854", birth: "Natural de San Fernando, Cádiz (Acta 1842)", death: "5 sep 1854 · San Fernando", placesSummary: "San Fernando · «Bevelagua» (Acta 1842!)", father: "LYVL-JG4", mother: "LYVL-GVB", spouses: ["LYVG-MVX"], children: ["LTRB-YCG"], fsSourcesCount: 1, gapReason: "Probada en tinta en 1842 como «Joaquina Bevelagua, nat.l de S.n Fern.do»; falta el bloque jun–dic 1854 de la Iglesia Mayor en DGS 004988697.", summary: "Natural de San Fernando, esposa de Alonso Estudillo (Medina Sidonia) y madre de los Estudillo Bebelagua.", notes: ["Su defunción del 5 sep 1854 cae en una laguna de digitalización del microfilm DGS 004988697 (termina el 31 may 1854)."], timeline: [{ year: "1842", text: "23 oct: nombrada «Joaquina Bevelagua, nat.l de S.n Fern.do».", meta: "DGS 004988695, img 600/1011 · Nº 444" }], sources: [{ title: "Nacimiento nieta Ildefonsa 23 oct 1842", cite: "DGS 004988695, img 600/1011 · Nº 444 · 33S7-9RLT-LSJ", url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RLT-LSJ?cc=2015325&i=599" }] },
    { id: "LYVL-JG4", name: "Andrés Bebelagua", gen: 9, branch: "vidal", role: "direct", grade: "lead", lifespan: "~1750 – fallecido", birth: "~1750 · Cádiz", placesSummary: "Cádiz · Gen 9 (pista Bebelagua)", father: null, mother: null, spouses: ["LYVL-GVB"], children: ["LYVG-MV5"], fsSourcesCount: 0, summary: "Generación 9 (~1750, Cádiz): padre de Joaquina Bebelagua Pérez.", notes: [], timeline: [], sources: [] },
    { id: "LYVL-GVB", name: "Nicolasa Pérez", gen: 9, branch: "vidal", role: "direct", grade: "lead", lifespan: "1750 – fallecida", placesSummary: "Cádiz · Gen 9 (pista Bebelagua)", father: null, mother: null, spouses: ["LYVL-JG4"], children: ["LYVG-MV5"], fsSourcesCount: 0, summary: "Generación 9 (1750): madre de Joaquina Bebelagua Pérez.", notes: [], timeline: [], sources: [] },
    { id: "LTRB-YRN", name: "Sebastiana Ortiz Garrido", gen: 7, branch: "vidal", role: "direct", grade: "lead", lifespan: "~1805 – fallecida", placesSummary: "San Fernando (pista Estudillo)", father: null, mother: null, spouses: ["LTRB-YCG"], children: ["LTRB-VG8"], fsSourcesCount: 0, summary: "Madre de Diego Estudillo Ortiz.", notes: [], timeline: [], sources: [] },
    { id: "L8S4-1VW", name: "Fernando Huerta Gómez", gen: 7, branch: "vidal", role: "direct", grade: "lead", lifespan: "1810 – fallecido", marriage: "~1835 · San Fernando", placesSummary: "San Fernando · Acta 1866–67 leída!", father: "LD1T-KWC", mother: "LD1T-K4F", spouses: ["KVL5-65K"], children: ["M8J5-C87"], fsSourcesCount: 2, summary: "Natural de San Fernando; padre de María y Ana Huertas Torrejón (confirmado en tinta como «Fern.do Huertas» en 1866–67, corrigiendo el error OCR «Santo Huertas»).", notes: [], timeline: [{ year: "1866", text: "Nombrado abuelo materno («Fern.do Huertas», San Fernando) junto a Francisca Torrejón en C/ San Pedro Mártir nº 2.", meta: "cc=2015325 · 1866–67, img 606/955 (leído en tinta)" }], sources: [{ title: "Nacimiento nieta Isabel 1866–67 (C/ San Pedro Mártir nº 2)", cite: "cc=2015325 · 1866–67, img 606/955 · 33S7-9RGR-5V2", url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RGR-5V2?cc=2015325&wc=QD7V-CK3%3A377115001%2C377115002%2C377293201&i=605" }] },
    { id: "LD1T-KWC", name: "Fernando Huertas", gen: 8, branch: "vidal", role: "direct", grade: "lead", lifespan: "~1785 – fallecido", placesSummary: "San Fernando (pista Estudillo)", father: null, mother: null, spouses: ["LD1T-K4F"], children: ["L8S4-1VW"], fsSourcesCount: 0, summary: "Padre de Fernando Huerta Gómez.", notes: [], timeline: [], sources: [] },
    { id: "LD1T-K4F", name: "Francisca Gómez", gen: 8, branch: "vidal", role: "direct", grade: "lead", lifespan: "~1788 – fallecida", placesSummary: "San Fernando (pista Estudillo)", father: null, mother: null, spouses: ["LD1T-KWC"], children: ["L8S4-1VW"], fsSourcesCount: 0, summary: "Madre de Fernando Huerta Gómez.", notes: [], timeline: [], sources: [] },
    { id: "KVL5-65K", name: "Francisca Torrejón Rodríguez", gen: 7, branch: "vidal", role: "direct", grade: "lead", lifespan: "1815 – fallecida", marriage: "~1835 · San Fernando", placesSummary: "San Fernando · Acta 1866–67 leída!", father: "9XF7-1BW", mother: "LDM8-TLJ", spouses: ["L8S4-1VW"], children: ["M8J5-C87"], fsSourcesCount: 1, summary: "Natural de San Fernando; confirmada en tinta (1866–67) junto a «Fern.do Huertas».", notes: [], timeline: [{ year: "1866", text: "Nombrada abuela materna («Fran.ca Torrejón», San Fernando) en C/ San Pedro Mártir nº 2.", meta: "cc=2015325 · 1866–67, img 606/955" }], sources: [{ title: "Nacimiento nieta Isabel 1866–67", cite: "cc=2015325 · 1866–67, img 606/955 · 33S7-9RGR-5V2", url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RGR-5V2?cc=2015325&wc=QD7V-CK3%3A377115001%2C377115002%2C377293201&i=605" }] },
    { id: "9XF7-1BW", name: "Joaquín Torrejón Mendoza", gen: 8, branch: "vidal", role: "direct", grade: "lead", lifespan: "1780 – fallecido", marriage: "5 jun 1805 · San Fernando", placesSummary: "San Fernando (pista Estudillo)", father: null, mother: null, spouses: ["LDM8-TLJ"], children: ["KVL5-65K"], fsSourcesCount: 0, summary: "Padre de Francisca Torrejón Rodríguez (casado el 5 jun 1805 en San Fernando, 6 hijos).", notes: [], timeline: [], sources: [] },
    { id: "LDM8-TLJ", name: "Mª Sebastiana Rodríguez Martínez", gen: 8, branch: "vidal", role: "direct", grade: "lead", lifespan: "1787 – fallecida", marriage: "5 jun 1805 · San Fernando", placesSummary: "San Fernando (pista Estudillo)", father: null, mother: null, spouses: ["9XF7-1BW"], children: ["KVL5-65K"], fsSourcesCount: 0, summary: "Madre de Francisca Torrejón Rodríguez.", notes: [], timeline: [], sources: [] },

    // GEN 8 — 5× GREAT-GRANDPARENTS
    { id: "LEAD-AV-1814", name: "D. Antonio Vidal", gen: 8, branch: "vidal", role: "direct", grade: "lead", lifespan: "† antes de sep 1814", death: "Fallecido antes del 2 sep 1814", placesSummary: "Madrid / San Fernando · Pista Poder 1814", father: null, mother: null, spouses: [], children: ["GWJY-BH3", "COL-MVD-1814"], fsSourcesCount: 0, hasAlert: true, alertSummary: "Pista notarial (2 sep 1814, Poder especial 005413929/884): padre difunto de Don Francisco Vidal (casado en San Fernando) y Manuel Vidal, herederos de 500 pesos sobre una casa en Calle de la Cruz Verde, Madrid. Falta confirmar que ese Don Francisco sea el mismo esposo de Josefa Soler.", gapReason: "El Poder especial de 1814 no nombra a Josefa Soler y los libros parroquiales de San Fernando de 1810–1822 requieren consulta presencial; queda como pista (lead) hasta consultar el matrimonio parroquial en el Archivo Diocesano de Cádiz / Castrense.", summary: "Posible padre de Francisco Vidal (GWJY-BH3) y de Manuel Vidal según el Poder especial del 2 de septiembre de 1814.", anecdotes: ["Tratamiento de «Don» («D. Antonio Vidal») en la escritura ante el escribano mayor de la Real Armada Cristóval Gómez (1814), donde sus hijos reclaman 500 pesos fuertes dejados por «Doña Agustina, cuyo apellido no tengo presente» sobre una casa en la madrileña Calle de la Cruz Verde.", "Contexto histórico verificado: el apoderado madrileño citado en la escritura, D. Antonio [Sebastián de] Castroviejo («Contraste de la plata»), era realmente el contrastador y marcador oficial de plata de la Villa y Corte de Madrid (Colegio de Plateros de San Eloy, activo entre 1781 y la década de 1810)."], notes: ["Descartado homónimo de 1849: Don Antonio Vidal (Oficial 1º del Cuerpo Administrativo de la Armada, esposo de Doña Manuela Toscano y padre de Don Manuel Vidal, Presbítero) falleció en 1849 (paga de Tocas el 29 may 1849, 3Q9M-CS88-J7HH) — 35 años después que nuestro D. Antonio Vidal († <1814).", "Requiere consulta directa en el Archivo Diocesano de Cádiz / Castrense y parroquias de Madrid (1775–1798)."], timeline: [{ year: "<1814", text: "Ya había fallecido el 2 de septiembre de 1814 cuando sus hijos Francisco y Manuel Vidal otorgan poder en San Fernando.", meta: "DGS 005413929, imgs 884–887" }], sources: [{ title: "Poder especial 2 sep 1814 (San Fernando)", cite: "DGS 005413929, imgs 884–887 · 3QS7-89MF-WFDN", url: "https://www.familysearch.org/ark:/61903/3:1:3QS7-89MF-WFDN?view=fullText&keywords=Francisco%20Vidal%2CMadrid&searchForm=advanced&lang=en" }] },
    { id: "G15H-9C6", name: "Francisco Benzo [¿o D. Antonio Benzo?]", gen: 8, branch: "vidal", role: "direct", grade: "lead", lifespan: "1748 – fallecido", placesSummary: "Savona, Italia vs Sanlúcar (CONFLICTO 1843!)", father: null, mother: null, spouses: ["G154-4QR"], children: ["GQTR-62T", "COL-JBV-1782"], fsSourcesCount: 0, hasAlert: true, alertSummary: "CONFLICTO CON ACTA DE 1843: la defunción de D. Nicolás Benzo (15 may 1843, firmada por su hijo Luís) nombra como padre a «D. Antonio Benzo de Sanlúcar [Tintorero|Pintorero]», en contraste con la hipótesis no documentada de Francisco Benzo de Savona.", summary: "Vinculado tradicionalmente a Savona (Italia), pero en conflicto directo con el acta original de 1843 («D. Antonio Benzo de Sanlúcar»).", anecdotes: ["El acta de 1843 demostró que no se puede dar por probado el origen en Savona hasta revisar el bautismo o matrimonio de Nicolás en Sanlúcar de Barrameda."], notes: ["Pendiente de confirmar mediante partidas parroquiales de Sanlúcar de Barrameda."], timeline: [], sources: [] },
    { id: "G154-4QR", name: "Mª Josefa Vázquez [¿o D.ª Dolores Sánchez?]", gen: 8, branch: "vidal", role: "direct", grade: "lead", lifespan: "1748 – fallecida", placesSummary: "Sanlúcar de Barrameda (CONFLICTO 1843!)", father: null, mother: null, spouses: ["G15H-9C6"], children: ["GQTR-62T", "COL-JBV-1782"], fsSourcesCount: 0, hasAlert: true, alertSummary: "CONFLICTO CON ACTA DE 1843: la defunción de D. Nicolás Benzo (15 may 1843) nombra como madre a «D.ª Dolores Sánchez de Sanlúcar», en contraste con la hipótesis no documentada de Mª Josefa Vázquez.", summary: "Hipótesis tradicional en contraste con «D.ª Dolores Sánchez de Sanlúcar» del acta original de 1843.", notes: ["Pendiente de confirmar mediante partidas parroquiales de Sanlúcar de Barrameda."], timeline: [], sources: [] },
    { id: "GWJY-51Y", name: "D. Simón García", gen: 8, branch: "vidal", role: "direct", grade: "proven", lifespan: "~1750 – fallecido", birth: "Natural de Morón de la Frontera, Sevilla", occupation: "Ejercicio del campo", placesSummary: "Morón de la Frontera · Campo (PROBADO 1841)", father: null, mother: null, spouses: ["GWJY-TJW"], children: ["GQTR-8XL"], fsSourcesCount: 1, gapReason: "PROVEN en tinta por defunción de su hija D.ª Mª de la Encarnación García (7 sep 1841, DGS 004988695/223).", summary: "Natural de Morón de la Frontera (ejercicio del campo), padre probado de Mª de la Encarnación García Aguilar.", anecdotes: ["En el acta de 1841 figura con tratamiento de «Don» («D. Simón García, natural de Morón, ejercicio del campo»)."], notes: [], timeline: [{ year: "1841", text: "Nombrado padre en la defunción de su hija en San Fernando.", meta: "DGS 004988695, img 223/1011 · Núm.º 166" }], sources: [{ title: "Defunción hija Encarnación (7 sep 1841)", cite: "DGS 004988695, img 223/1011 · 33S7-9RLT-JKK", url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RLT-JKK?cat=koha%3A1123338&view=fullText&lang=fr&groupId=M94X-QQC" }] },
    { id: "GWJY-TJW", name: "D.ª Gertrudis Aguilar", gen: 8, branch: "vidal", role: "direct", grade: "proven", lifespan: "~1750 – fallecida", birth: "Natural de Morón de la Frontera, Sevilla", placesSummary: "Morón de la Frontera (PROBADA 1841)", father: null, mother: null, spouses: ["GWJY-51Y"], children: ["GQTR-8XL"], fsSourcesCount: 1, gapReason: "PROVEN en tinta por defunción de su hija D.ª Mª de la Encarnación García (7 sep 1841, DGS 004988695/223).", summary: "Natural de Morón de la Frontera, madre probada de Mª de la Encarnación García Aguilar.", anecdotes: [], notes: [], timeline: [{ year: "1841", text: "Nombrada madre en la defunción de su hija en San Fernando.", meta: "DGS 004988695, img 223/1011 · Núm.º 166" }], sources: [{ title: "Defunción hija Encarnación (7 sep 1841)", cite: "DGS 004988695, img 223/1011 · 33S7-9RLT-JKK", url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RLT-JKK?cat=koha%3A1123338&view=fullText&lang=fr&groupId=M94X-QQC" }] },

    // ROMERO / SUCINO LEAD CHAIN (GEN 5 -> GEN 8, STRIPED AS 'lead' UNTIL 1928 LITERAL CONFIRMS GEN 3->4!)
    { id: "LEAD-PRM", name: "Pedro Romero Macin[e|s]", gen: 5, branch: "romero", role: "direct", grade: "lead", lifespan: "1850 – fallecido", birth: "1850 · Chiclana de la Frontera, Cádiz (54 años en 1904)", occupation: "Jornalero (1904)", residence: "Casa #178, San Fernando (1904 · 44 años res.)", placesSummary: "Chiclana → San Fernando (Casa #178)", father: null, mother: null, spouses: ["LEAD-MBM"], children: ["ORAL-RR", "COL-JRB-1879", "COL-MRB-1883", "COL-IRB-1885", "COL-ARB-1889", "COL-PRB-1891", "COL-ANR-1895"], fsSourcesCount: 1, gapReason: "Pista fuerte (Casa #178, padrón 1904, 004988691/374): padre de Rafael Romero Bernal (mar 1897). Confirmar enlace con el literal de 1928 de Mª Carmen Romero Sucino.", summary: "Jornalero natural de Chiclana residente en San Fernando desde ~1860; padre de 7 hijos en la Casa #178.", anecdotes: ["Vivía con sus 7 hijos en la Casa nº 178 en 1904, pared con pared con Juan Sucino Lagóstena y la pequeña Ángeles (Casa nº 177)."], notes: ["Indexado como «Pedro Romero Marine»; la 3ª letra en tinta es claramente una «c» (Macine/Macías)."], timeline: [{ year: "1904", text: "Casa #178, 54 años, Chiclana, Jornalero, 44 años en San Fernando, con María Bernal Marín y 7 hijos.", meta: "DGS 004988691, img 374/911" }], sources: [{ title: "Padrón San Fernando 1904 (Casas #177–#178)", cite: "DGS 004988691, img 374/911 · 33S7-9RL1-6VN", url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RL1-6VN?view=index&cc=2015325&lang=fr" }] },
    { id: "LEAD-MBM", name: "María Bernal Marín", fsId: "KNYG-27B", gen: 5, branch: "romero", role: "direct", grade: "lead", lifespan: "~1858 – fallecida", birth: "~1858 (candidata KNYG-27B: 4 mar 1859) · San Fernando, Cádiz (46 años en 1904)", residence: "Casa #178, San Fernando (1904)", placesSummary: "San Fernando, Cádiz (Casa #178)", father: "KNYG-2H5", mother: "K4PN-2RM", spouses: ["LEAD-PRM"], children: ["ORAL-RR", "COL-JRB-1879", "COL-MRB-1883", "COL-IRB-1885", "COL-ARB-1889", "COL-PRB-1891", "COL-ANR-1895"], fsSourcesCount: 5, gapReason: "Pista fuerte (1889–1919 en San Fernando): madre de Rafael Romero Bernal. Hipótesis Gen 6 muy sólida (KNYG-27B, 4 mar 1859): hija de Joaquín Bernal Ruiz y Mª Gertrudis Marín Lanzetas (su primogénito se llamó Joaquín Romero Bernal, 24 dic 1879!). Confirmar con literal de 1928 y nacimiento de Joaquín (1879).", summary: "Natural de San Fernando; madre de 7 hijos Romero Bernal (Joaquín, Manuel, Dionisio, Antonia, José, Antonio y Rafael), viuda en ~1918–19.", anecdotes: ["Seguida en cinco padrones de San Fernando (1889, 1894, 1899, 1904 y 1914–19); el padrón de 1904 corrige los nombres de sus hijos Dionisio (feb 1885) y José (jun 1891), y nombra a Joaquín (24 dic 1879, Soldado), igual que el abuelo candidato Joaquín Bernal Ruiz."], notes: ["ARK 1904: KNL7-76Y."], timeline: [{ year: "1904", text: "Casa #178, 46 años, S. Fernando, con Pedro Romero Macine (Chiclana, 44 años en San Fernando) y 7 hijos.", meta: "DGS 004988691, img 374/911" }], sources: [{ title: "Padrón San Fernando 1904", cite: "DGS 004988691, img 374/911 · KNL7-76Y", url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RL1-6VN?view=index&cc=2015325&lang=fr" }] },
    { id: "KNYG-2H5", name: "Joaquín Antonio José Mª Bernal Ruiz", gen: 6, branch: "romero", role: "direct", grade: "lead", lifespan: "14 sep 1812 – fallecido", birth: "14 sep 1812 · San Fernando, Cádiz (30 años en ene 1843)", marriage: "17/18 ene 1843 · Parroquia Diocesana de San Pedro, San Fernando", occupation: "Jornalero (1843)", residence: "Calle Real, junto á la Capilla de la Salud, San Fernando (1843)", placesSummary: "San Fernando · Boda 1843 leída en tinta!", father: "M8J5-Z7J", mother: "LCPG-FR2", spouses: ["K4PN-2RM"], children: ["LEAD-MBM"], fsSourcesCount: 1, gapReason: "Boda del 18 ene 1843 leída en tinta (DGS 004988695, img 611/1011): prueba a sus padres Francisco Bernal (Soldado de Dragones, Santiponce) y Micaela Ruiz (San Fernando). Marcado «Pista» hasta confirmar el salto a María Bernal Marín con el nacimiento de Joaquín (24 dic 1879).", summary: "Jornalero natural de San Fernando; casado en ene 1843 en la Parroquia de San Pedro con Mª Gertrudis Marín Lanzetas.", anecdotes: ["En su boleta de matrimonio del 18 de enero de 1843 (DGS 004988695, img 611) constan viviendo en «Calle Real junto á la Capilla de la Salud» y desvela que su padre era Soldado de Dragones natural de Santiponce (Sevilla) y su suegro natural de Sanvianzo (Génova)."], notes: [], timeline: [{ year: "1843", text: "17/18 ene: casa con María Marín en la Parroquia Diocesana de San Pedro; el acta prueba a los 4 padres en tinta.", meta: "DGS 004988695, img 611/1011 · 33SQ-GRLT-LR3 (leído en tinta)" }], sources: [{ title: "Boleta matrimonio 18 ene 1843 (San Pedro, San Fernando)", cite: "DGS 004988695, img 611/1011 · 33SQ-GRLT-LR3", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRLT-LR3?cc=2015325&wc=QD7V-CV3%3A377115001%2C377115002%2C377691001" }] },
    { id: "K4PN-2RM", name: "Mª Gertrudis Josefa L. Marín Lanzetas", gen: 6, branch: "romero", role: "direct", grade: "lead", lifespan: "1 nov 1821 – fallecida", birth: "1 nov 1821 · San Fernando, Cádiz (21 años en ene 1843)", marriage: "17/18 ene 1843 · Parroquia Diocesana de San Pedro, San Fernando", residence: "Calle Real, junto á la Capilla de la Salud, San Fernando (1843)", placesSummary: "San Fernando · Boda 1843 leída en tinta!", father: "KNYG-248", mother: "KNYG-2XT", spouses: ["KNYG-2H5"], children: ["LEAD-MBM"], fsSourcesCount: 1, gapReason: "Boda del 18 ene 1843 leída en tinta (DGS 004988695, img 611/1011): prueba a sus padres Lorenzo Marín (Sanvianzo, Génova) y María Lanzeta (Málaga). Marcada «Pista» hasta confirmar el salto a María Bernal Marín con el acta de 1879.", summary: "Natural de San Fernando, hija de un inmigrante genovés (Lorenzo Marín, de Sanvianzo) y de María Lanzeta (de Málaga).", notes: [], timeline: [{ year: "1843", text: "17/18 ene: casa con Joaquín Bernal en la Parroquia Diocesana de San Pedro (21 años).", meta: "DGS 004988695, img 611/1011" }], sources: [{ title: "Boleta matrimonio 18 ene 1843", cite: "DGS 004988695, img 611/1011 · 33SQ-GRLT-LR3", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRLT-LR3?cc=2015325&wc=QD7V-CV3%3A377115001%2C377115002%2C377691001" }] },
    { id: "M8J5-Z7J", name: "Francisco Bernal García", gen: 7, branch: "romero", role: "direct", grade: "lead", lifespan: "~1785 – fallecido", birth: "Natural de Santiponce, Sevilla (Boda 1843)", occupation: "Soldado de Dragones (Boda 1843)", placesSummary: "Santiponce (Sevilla) → San Fernando · Dragones! (×2)", father: null, mother: null, spouses: ["LCPG-FR2"], children: ["KNYG-2H5", "L89K-2QN"], fsSourcesCount: 2, gapReason: "Probado en tinta en DOS actas de 1843 (boda de Joaquín 18 ene 1843 y nacimiento de su nieta Ángela 29 nov 1843): ¡colapso de pedigrí! Es antepasado por las dos líneas (Romero–Bernal y Sucino–Martínez–Vila). Marcado «Pista» hasta confirmar el puente Gen 3→4.", summary: "Soldado de Dragones natural de Santiponce (Sevilla), padre probado en tinta (1843) de los hermanos Joaquín y Ana Bernal Ruiz.", anecdotes: ["¡Caballería de Dragones desde Santiponce (Itálica, Sevilla) y colapso de pedigrí! Aparece dos veces en tu abanico: por su hijo Joaquín Bernal Ruiz (rama Romero–Bernal) y por su hija Ana Bernal Ruiz (rama Sucino–Martínez–Vila)."], notes: [], timeline: [{ year: "1843", text: "18 ene: citado «Francisco Bernal, Soldado de Dragones, Santiponce, Sevilla» (boda de su hijo Joaquín).", meta: "DGS 004988695, img 611/1011" }, { year: "1843", text: "29 nov: citado «Fran.co Bernal de Santi-Ponce Prov.ª de Sevilla» (nacimiento de su nieta Ángela Vila Bernal).", meta: "DGS 004988695, img 867/1011 · Nº 94" }], sources: [{ title: "Boda hijo Joaquín 18 ene 1843", cite: "DGS 004988695, img 611/1011 · 33SQ-GRLT-LR3", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRLT-LR3?cc=2015325&wc=QD7V-CV3%3A377115001%2C377115002%2C377691001" }, { title: "Nacimiento nieta Ángela 29 nov 1843", cite: "DGS 004988695, img 867/1011 · Nº 94 · 33SQ-GRLT-2WQ", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRLT-2WQ?cc=2015325&wc=QD7V-CV3%3A377115001%2C377115002%2C377691001" }] },
    { id: "LCPG-FR2", name: "Micaela Ruiz González", gen: 7, branch: "romero", role: "direct", grade: "lead", lifespan: "~1790 – fallecida", birth: "Natural de San Fernando, Cádiz (Actas 1843)", placesSummary: "San Fernando, Cádiz (×2 · Colapso pedigrí)", father: null, mother: null, spouses: ["M8J5-Z7J"], children: ["KNYG-2H5", "L89K-2QN"], fsSourcesCount: 2, summary: "Natural de San Fernando; esposa del Soldado de Dragones Francisco Bernal y madre de los hermanos Joaquín y Ana Bernal Ruiz (antepasada por partida doble).", notes: [], timeline: [{ year: "1843", text: "Citada en las dos actas de 1843 (ene y nov) como «Micaela Ruiz, San Fernando, Cádiz».", meta: "DGS 004988695, imgs 611 y 867" }], sources: [] },
    { id: "KNYG-248", name: "Lorenzo Marín Marín", gen: 7, branch: "romero", role: "direct", grade: "lead", lifespan: "1783 – 1835", birth: "Natural de Sanvianzo (prob. San Biagio), Génova, Italia (Boda 1843)", marriage: "22 mar 1813 · San Fernando", occupation: "Jornalero (Boda 1843)", placesSummary: "Sanvianzo / San Biagio (Génova) → San Fernando!", father: null, mother: null, spouses: ["KNYG-2XT"], children: ["K4PN-2RM"], fsSourcesCount: 1, gapReason: "Probado en tinta en la boda de su hija (18 ene 1843, 004988695/611) como «Lorenzo Marin, Jornalero, Sanvianzo, Genova»; marcado «Pista» hasta confirmar el puente Gen 5→6.", summary: "Inmigrante genovés («Sanvianzo, Génova», probable transcripción española de la parroquia genovesa de San Biagio), jornalero en San Fernando y padre de Mª Gertrudis Marín Lanzetas.", anecdotes: ["¡Otro inmigrante genovés más en la familia! En la boda de 1843 consta en tinta como «Lorenzo Marin, Jornalero, Sanvianzo, Genova» — grafía hispanizada de la parroquia ligur de San Biagio (Val Polcevera, Génova)."], notes: [], timeline: [{ year: "1843", text: "Citado como «Lorenzo Marin, Jornalero, Sanvianzo, Genova».", meta: "DGS 004988695, img 611/1011" }], sources: [{ title: "Boda hija María 18 ene 1843", cite: "DGS 004988695, img 611/1011 · 33SQ-GRLT-LR3", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRLT-LR3?cc=2015325&wc=QD7V-CV3%3A377115001%2C377115002%2C377691001" }] },
    { id: "KNYG-2XT", name: "Mª Dolores Lanzetas Marenga", gen: 7, branch: "romero", role: "direct", grade: "lead", lifespan: "~1790 – fallecida", birth: "Natural de Málaga, Málaga (Boda 1843)", marriage: "22 mar 1813 · San Fernando", placesSummary: "Málaga → San Fernando (Boda 1843)", father: null, mother: null, spouses: ["KNYG-248"], children: ["K4PN-2RM"], fsSourcesCount: 1, summary: "Natural de Málaga; esposa del genovés Lorenzo Marín y madre de Mª Gertrudis Marín Lanzetas.", notes: [], timeline: [{ year: "1843", text: "Citada como «Maria Lanzeta, Malaga, Malaga».", meta: "DGS 004988695, img 611/1011" }], sources: [] },
    { id: "KHCB-M2P", name: "Juan Antonio Sucino Lagóstena", gen: 5, branch: "romero", role: "direct", grade: "lead", lifespan: "14 ago 1860 – 7 mar 1922", birth: "14 ago 1860 · San Fernando, Cádiz", death: "7 mar 1922 · San Fernando, Cádiz", occupation: "Jornalero / Hortelano (Pago Herrera)", residence: "Casa #177 (1904) · Pago Herrera (~1907–08)", placesSummary: "San Fernando · Pago Herrera (Casa #177)", father: "LKKR-6YT", mother: "KNR4-7MM", spouses: ["LZD2-5N4"], children: ["ORAL-AS"], fsSourcesCount: 4, gapReason: "Pista fuerte (Casa #177 en 1904, vecino de Rafael Romero Bernal): padre de Ángela Sucino Martínez. Confirmar con literal de 1928.", summary: "Hortelano del Pago Herrera (San Fernando), padre de 6 hijos con Ana Martínez Vila.", anecdotes: ["En el padrón de 1904 fue indexado como «Juan Ancina Lagóstena» y vivía literalmente en la Casa nº 177 junto a los Romero Bernal (#178)."], notes: ["Hortelano residente en el Pago Herrera de San Fernando."], timeline: [{ year: "1860", text: "Nace el 14 de agosto en San Fernando.", meta: "Registros de San Fernando" }, { year: "1904", text: "Casa #177, 44 años, Jornalero, con Ana Martínez Vila (30) y 6 hijos (incl. Ángeles, 6).", meta: "DGS 004988691, img 374/911" }], sources: [{ title: "Padrón San Fernando 1904 (Casa #177)", cite: "DGS 004988691, img 374/911 · 33S7-9RL1-6VN", url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RL1-6VN?view=index&cc=2015325&lang=fr" }] },
    { id: "LZD2-5N4", name: "Ana Martínez Vila", gen: 5, branch: "romero", role: "direct", grade: "lead", lifespan: "5 ago 1872/74 – fallecida", birth: "5 ago 1872 (Padrón 1889–90; también citada como 5 ago 1874) · San Fernando, Cádiz", marriage: "1894 · San Fernando", literacy: "Sí (1889–90)", residence: "Pago Albuera (1889–90) → Casa #177 (1904), San Fernando", placesSummary: "San Fernando · Pago Albuera (Padrón 1889–90!)", father: "L26D-VRV", mother: "L26D-V1W", spouses: ["KHCB-M2P"], children: ["ORAL-AS"], fsSourcesCount: 3, gapReason: "Padres (Ciriaco Martínez Mérida × Ángela Vila Bernal) probados en tinta en el Padrón 1889–90 (Pago Albuera, 004988688/490); marcada «Pista» hasta confirmar Gen 3→4 con el literal de 1928.", summary: "Natural de San Fernando, alfabetizada; hija del hortelano Ciriaco Martínez Mérida y Ángela Vila Bernal, esposa de Juan Antonio Sucino Lagóstena.", anecdotes: ["En el Padrón de 1889–1890 (Pago Albuera, DGS 004988688 img 490) aparece con 17 años (n. 5 ago 1872), alfabetizada («S.»), viviendo con sus padres y 6 hermanos — y en el mismo Pago Albuera vivía Dolores Bernal Marín, pariente de la rama Romero–Bernal."], notes: ["Pequeña discrepancia de 2 años en nacimiento: Padrón 1889–90 dice 5 ago 1872 (17 años); otras referencias citan 5 ago 1874."], timeline: [{ year: "1889–90", text: "Pago Albuera, 17 años (5 ago 1872), Soltera, «S.» (alfabetizada), en casa de sus padres Ciriaco Martínez y Ángeles Vila.", meta: "DGS 004988688, img 490/930 · 33SQ-GRGG-SWXY (leído en tinta)" }, { year: "1904", text: "Casa #177, 30 años, con Juan Sucino y sus 6 hijos.", meta: "DGS 004988691, img 374/911" }], sources: [{ title: "Padrón San Fernando 1889–90 (Pago Albuera)", cite: "DGS 004988688, img 490/930 · 33SQ-GRGG-SWXY", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRGG-SWXY?view=explore" }] },
    { id: "L26D-VRV", name: "Ciriaco Martínez Mérida", gen: 6, branch: "romero", role: "direct", grade: "lead", lifespan: "7 ene 1837 – fallecido", birth: "7 ene 1837 · San Fernando, Cádiz (52 años en 1889–90)", marriage: "6 nov 1869 · San Fernando", occupation: "Hortelano (1889–90)", residence: "Pago Albenda, San Fernando (1889–90)", placesSummary: "San Fernando · Pago Albenda (7 ene 1837)", father: "KNB9-H8Y", mother: "KNBZ-X94", spouses: ["L26D-V1W"], children: ["LZD2-5N4"], fsSourcesCount: 2, gapReason: "Probado en tinta como padre de Ana Martínez Vila (Padrón 1889–90, Pago Albenda, 004988688/490); marcado «Pista» hasta confirmar Gen 3→4 con el literal de 1928.", summary: "Hortelano del Pago Albenda (San Fernando), hijo de un inmigrante cántabro de Campoo de Suso (Ciriaco Martínez Rodríguez) y padre de 7 hijos con Ángela Vila Bernal.", notes: ["Nacimiento verificado en tinta como «7 Enero 1837»."], timeline: [{ year: "1889–90", text: "Pago Albenda, 52 años (7 ene 1837), San Fernando, Casado, Hortelano, con Ángeles Vila Bernal y 7 hijos.", meta: "DGS 004988688, img 490 (leído en tinta)" }], sources: [{ title: "Padrón San Fernando 1889–90 (Pago Albenda)", cite: "DGS 004988688, img 490 · 33SQ-GRGG-SWXY", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRGG-SWXY?view=explore" }] },
    { id: "L26D-V1W", name: "Ángela / Ángeles Vila Bernal", gen: 6, branch: "romero", role: "direct", grade: "lead", lifespan: "29 nov 1843 – 21 feb 1895", birth: "29 nov 1843 (acta original Nº 94; Padrón 1889 decía 1 abr 1849) · Calle P.º de Cam[?brio] nº 4, San Fernando", marriage: "6 nov 1869 · San Fernando", death: "21 feb 1895 · San Fernando", residence: "Pago Albenda, San Fernando (1889–90)", placesSummary: "San Fernando · Acta 29 nov 1843 leída!", father: "L84K-CQZ", mother: "L89K-2QN", spouses: ["L26D-VRV"], children: ["LZD2-5N4"], fsSourcesCount: 3, gapReason: "Nacimiento original del 29 nov 1843 leído en tinta (004988695/867, Nº 94): prueba en tinta a sus padres Santiago Vila × Ana Bernal y a los 4 abuelos (Génova y Santiponce — ¡colapso de pedigrí con los Bernal Ruiz!). Marcada «Pista» hasta confirmar Gen 3→4 con el literal de 1928.", summary: "Natural de San Fernando (29 nov 1843 – 21 feb 1895); su acta de nacimiento desvela un colapso de pedigrí familiar y otro abuelo genovés (San Giorgio di Bavari).", anecdotes: ["En el Padrón de 1889 se quitó cinco años y medio («40 años, 1 Abril 1849»), pero su acta original de 1843 (DGS 004988695, img 867, Nº 94) aclara su fecha real: nació exactamente el 29 de noviembre de 1843 a las 2 de la mañana.", "¡Colapso de pedigrí! Su madre Ana Bernal Ruiz era hermana de Joaquín Bernal Ruiz (candidato de la rama Romero–Bernal): ambos eran hijos del Soldado de Dragones Francisco Bernal (Santiponce) y Micaela Ruiz."], notes: [], timeline: [{ year: "1843", text: "29 nov: nace a las 2 de la mañana en Calle P.º de Cam[?brio] nº 4; el acta nombra a los 4 abuelos (José Vila de San Jorge de Bavari en Génova, María Sumarriva, Francisco Bernal de Santiponce y Micaela Ruiz).", meta: "DGS 004988695, img 867/1011 · Nº 94 (leído en tinta)" }, { year: "1889–90", text: "Pago Albenda, registrada con 40 años (1 abr 1849), con Ciriaco Martínez Mérida y 7 hijos.", meta: "DGS 004988688, img 490" }], sources: [{ title: "Nacimiento original 29 nov 1843 (Nº 94, 4 abuelos en tinta)", cite: "DGS 004988695, img 867/1011 · Nº 94 · 33SQ-GRLT-2WQ", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRLT-2WQ?cc=2015325&wc=QD7V-CV3%3A377115001%2C377115002%2C377691001" }, { title: "Padrón San Fernando 1889–90 (Pago Albenda)", cite: "DGS 004988688, img 490 · 33SQ-GRGG-SWXY", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRGG-SWXY?view=explore" }] },
    { id: "KNB9-H8Y", name: "Ciriaco Martínez Rodríguez", gen: 7, branch: "romero", role: "direct", grade: "lead", lifespan: "14 jun 1793 – ~1840", birth: "14 jun 1793 (baut. 18 jun, San Martín) · Soto, Hermandad de Campoo de Suso, Cantabria", marriage: "8 jul 1822 · San Fernando, Cádiz", death: "Antes de ~1841 (esposa viuda en Padrón ~1841, 004988685/1014)", placesSummary: "Campoo de Suso (Cantabria) → San Fernando · Bautismo 1793 leído!", father: "KNBZ-X99", mother: "KNBZ-X93", spouses: ["KNBZ-X94"], children: ["L26D-VRV"], fsSourcesCount: 2, gapReason: "BAUTISMO DE 18 JUN 1793 LEÍDO EN TINTA (San Martín de Soto, DGS 004392826, img 864, f. 159): prueba en tinta Cantabria y los 4 abuelos (Gen 9 en Villanueva de Carrales, Burgos y Ormas, Cantabria!). Marcado «Pista» solo hasta confirmar Gen 3→4 con el literal de 1928.", summary: "Emigrante «montañés» nacido en Soto (Hermandad de Campoo de Suso, Cantabria) el 14 jun 1793; casado en San Fernando en 1822 con Fernanda Mérida Arriaza (6 hijos).", anecdotes: ["¡Ruta del norte al sur probada en tinta de 1793! Su partida de bautismo en San Martín de Soto (f. 159, nº 38) cuenta que el cura D. Gregorio Carrera de los Ríos lo bautizó de urgencia el mismo 14 de junio y le puso el Santo Óleo el 18, corrigiendo además el origen de sus abuelos paternos a Villanueva de Carrales (Alfoz de Bricia, Burgos)."], notes: ["En el padrón ~1841 (archivado en Padrones 1847, img 1014) su esposa Fernanda Mérida ya figura como viuda de 35 años con sus 6 hijos (Ciriaco de 4 años) y mención a la renta del marido en el Pago Albenda."], timeline: [{ year: "1793", text: "14 jun: nace en Soto (Campoo de Suso, Cantabria); bautizado el 18 jun en San Martín; el acta nombra a los 4 abuelos en Villanueva de Carrales (Burgos) y Ormas (Cantabria).", meta: "DGS 004392826, img 864/1087 · Folio 159, nº 38 (leído en tinta)" }, { year: "~1841", text: "Ya fallecido: su viuda Fernanda Mérida (35) consta en San Fernando con sus 6 hijos (Rafaela 19, Juana 15, Ant.ª 11, Carmen 9, Fernanda 5, Ciriaco 4).", meta: "DGS 004988685, img 1014/1651" }], sources: [{ title: "Bautismo original 18 jun 1793 (San Martín de Soto, Cantabria)", cite: "cc=2078544 · DGS 004392826, img 864/1087 · Folio 159, nº 38 · S3HY-6SV7-CYD", url: "https://familysearch.org/ark:/61903/3:1:S3HY-6SV7-CYD?cc=2078544&wc=Q6MC-P2Z%3A357504401%2C360851901%2C357733502%2C360853201" }, { title: "Padrón San Fernando ~1841 (viuda Fernanda Mérida)", cite: "DGS 004988685, img 1014/1651 · 33S7-9RGK-W1Y", url: "https://familysearch.org/ark:/61903/3:1:33S7-9RGK-W1Y?cc=2015325&wc=QD7V-CVY%3A377115001%2C377115002%2C377529601" }] },
    { id: "KNBZ-X94", name: "Fernanda Josefa de Mérida Arriaza", gen: 7, branch: "romero", role: "direct", grade: "lead", lifespan: "26 mar 1805 – fallecida", birth: "26 mar 1805 (baut. 27 mar, S. Pedro y S. Pablo) · San Fernando, Cádiz", marriage: "8 jul 1822 · San Fernando", placesSummary: "San Fernando, Cádiz", father: "KVG9-3RV", mother: "KVG9-3RK", spouses: ["KNB9-H8Y"], children: ["L26D-VRV"], fsSourcesCount: 1, summary: "Natural de San Fernando (1805); esposa del cántabro Ciriaco Martínez Rodríguez y madre de 6 hijos.", notes: [], timeline: [], sources: [] },
    { id: "L84K-CQZ", name: "Santiago Vila Sumarriba", gen: 7, branch: "romero", role: "direct", grade: "lead", lifespan: "1821 – fallecido", birth: "1821 · San Fernando, Cádiz", marriage: "23 nov 1842 · San Fernando", occupation: "Hortelano (1843)", placesSummary: "San Fernando · Hortelano (Acta 1843!)", father: "KNWK-T9V", mother: "KNHW-DN7", spouses: ["L89K-2QN"], children: ["L26D-V1W"], fsSourcesCount: 5, gapReason: "Probado en tinta en el nacimiento de su hija Ángela (29 nov 1843, 004988695/867, Nº 94); marcado «Pista» hasta confirmar Gen 3→4 con el literal de 1928.", summary: "Hortelano de San Fernando, hijo del inmigrante genovés José Vila (San Giorgio di Bavari); casado en 1842 con Ana Bernal Ruiz (9 hijos).", anecdotes: ["En el acta de 1843 el escribiente escribió inicialmente su apellido materno «Sumarriba», lo tachó y puso «Vila» encima — prueba en tinta de ambos apellidos."], notes: [], timeline: [{ year: "1843", text: "29 nov: padre de Ángela en Calle P.º de Cam[?brio] nº 4, Hortelano.", meta: "DGS 004988695, img 867 · Nº 94 (leído en tinta)" }], sources: [{ title: "Nacimiento hija Ángela 29 nov 1843", cite: "DGS 004988695, img 867/1011 · Nº 94 · 33SQ-GRLT-2WQ", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRLT-2WQ?cc=2015325&wc=QD7V-CV3%3A377115001%2C377115002%2C377691001" }] },
    { id: "L89K-2QN", name: "Ana Bernal Ruiz", gen: 7, branch: "romero", role: "direct", grade: "lead", lifespan: "1823 – <1890", birth: "1823 · San Fernando, Cádiz", marriage: "23 nov 1842 · San Fernando", death: "Antes de 1890 · San Fernando", placesSummary: "San Fernando · Hermana de Joaquín Bernal Ruiz!", father: "M8J5-Z7J", mother: "LCPG-FR2", spouses: ["L84K-CQZ"], children: ["L26D-V1W"], fsSourcesCount: 1, gapReason: "Probada en tinta en el nacimiento de su hija Ángela (29 nov 1843, 004988695/867, Nº 94): hija de Francisco Bernal (Santiponce) y Micaela Ruiz (San Fernando) — hermana de Joaquín Bernal Ruiz!", summary: "Natural de San Fernando, hija del Soldado de Dragones Francisco Bernal (Santiponce) y Micaela Ruiz; madre de 9 hijos con Santiago Vila Sumarriba.", anecdotes: ["¡Colapso de pedigrí documentado en tinta de 1843! Era hermana de Joaquín Bernal Ruiz (candidato de la rama Romero–Bernal), lo que explica que sus nietos Rafael Romero Bernal y Ángela Sucino Martínez vivieran pared con pared en 1904."], notes: [], timeline: [{ year: "1843", text: "29 nov: madre de Ángela; el acta prueba a sus padres Francisco Bernal (Santiponce, Sevilla) y Micaela Ruiz (San Fernando).", meta: "DGS 004988695, img 867 · Nº 94" }], sources: [{ title: "Nacimiento hija Ángela 29 nov 1843", cite: "DGS 004988695, img 867/1011 · Nº 94 · 33SQ-GRLT-2WQ", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRLT-2WQ?cc=2015325&wc=QD7V-CV3%3A377115001%2C377115002%2C377691001" }] },
    { id: "KNBZ-X99", name: "Juan Martínez Díez", gen: 8, branch: "romero", role: "direct", grade: "lead", lifespan: "~1756 – 31 ene 1828", death: "31 ene 1828 · Soto, Hermandad de Campoo de Suso, Cantabria", marriage: "3 nov 1781 · San Martín de Soto, Cantabria", placesSummary: "Villanueva de Carrales (Burgos) → Soto, Cantabria (Boda 1781 y Baut. 1793!)", father: "LVNF-JWC", mother: "LVNF-JZJ", spouses: ["KNBZ-X93"], children: ["KNB9-H8Y"], fsSourcesCount: 5, gapReason: "Casamiento original del 3 nov 1781 y bautismo de su hijo en 1793 leídos en tinta (San Martín de Soto); pendiente de confirmar el enlace de 1928 en San Fernando.", summary: "Natural de Villanueva de Carrales (Burgos); casado el 3 nov 1781 en San Martín de Soto (Cantabria) con Antonia Rodríguez Cabanzón tras amonestaciones certificadas por el párroco D. Santiago Sedano (9 hijos).", notes: [], timeline: [{ year: "1781", text: "3 nov: contrae matrimonio in facie Ecclesiae en San Martín de Soto con Antonia Rodríguez Cabanzón, previa certificación de amonestaciones en Villanueva de Carrales.", meta: "San Martín de Soto, Img 651–652 (leído en tinta)" }, { year: "1793", text: "18 jun: padre de Ciriaco en San Martín de Soto.", meta: "San Martín de Soto, Folio 159" }], sources: [{ title: "Matrimonio original 3 nov 1781 (San Martín de Soto)", cite: "Diócesis de Santander · San Martín de Soto · Imgs 651–652 · S3HY-6SV7-GK1", url: "https://familysearch.org/ark:/61903/3:1:S3HY-6SV7-GK1?cc=2078544&wc=Q6MC-P2Z%3A357504401%2C360851901%2C357733502%2C360853201" }, { title: "Bautismo hijo Ciriaco 18 jun 1793", cite: "Diócesis de Santander · San Martín de Soto · Img 864/1087 · S3HY-6SV7-CYD", url: "https://familysearch.org/ark:/61903/3:1:S3HY-6SV7-CYD?cc=2078544&wc=Q6MC-P2Z%3A357504401%2C360851901%2C357733502%2C360853201" }] },
    { id: "KNBZ-X93", name: "Antonia Rodríguez Cabanzón", gen: 8, branch: "romero", role: "direct", grade: "lead", lifespan: "12 may 1757 – 22 jun 1824", birth: "12 may 1757 (baut. 16 may, San Martín) · Soto, Hermandad de Campoo de Suso, Cantabria", death: "22 jun 1824 · Soto, Hermandad de Campoo de Suso, Cantabria", marriage: "3 nov 1781 · San Martín de Soto, Cantabria", placesSummary: "Soto / Ormas, Cantabria (Baut. 1757 y Boda 1781!)", father: "LVNF-JT9", mother: "LKSV-M9G", spouses: ["KNBZ-X99"], children: ["KNB9-H8Y"], fsSourcesCount: 6, gapReason: "Bautismo del 16 may 1757, boda del 3 nov 1781 y bautismo de su hijo (1793) leídos en tinta en San Martín de Soto; pendiente de confirmar el enlace de 1928 en San Fernando.", summary: "Nacida el 12 may 1757 en Soto (Campoo de Suso, Cantabria), hija de Francisco Rodríguez Cabanzón y María Mantilla; casada en 1781 con Juan Martínez Díez (9 hijos).", anecdotes: ["Su bautismo original del 16 de mayo de 1757 (San Martín de Soto, img 551) desveló un detalle íntimo del siglo XVIII: su madre María Mantilla era viuda de un matrimonio anterior con Manuel [?Lozano|?Alonso], y sus padrinos fueron el presbítero D. Agustín de los Ríos y Josefa Rodríguez Cabanzón."], notes: [], timeline: [{ year: "1757", text: "12 may (baut. 16 may): nace en Soto; el acta nombra a sus padres Francisco Rodríguez y María Mantilla (viuda) y a sus abuelos paternos Juan Rodríguez Cabanzón y Doña Bernarda Mantilla.", meta: "San Martín de Soto, Imgs 551–552 (leído en tinta)" }, { year: "1781", text: "3 nov: casa en San Martín de Soto con Juan Martínez Díez.", meta: "San Martín de Soto, Imgs 651–652 (leído en tinta)" }, { year: "1793", text: "18 jun: madre de Ciriaco en San Martín de Soto.", meta: "San Martín de Soto, Folio 159" }], sources: [{ title: "Bautismo original 16 may 1757 (San Martín de Soto)", cite: "Diócesis de Santander · San Martín de Soto · Imgs 551–552 · S3HY-6SV7-K4N", url: "https://familysearch.org/ark:/61903/3:1:S3HY-6SV7-K4N?cc=2078544&wc=Q6MC-P2Z%3A357504401%2C360851901%2C357733502%2C360853201" }, { title: "Matrimonio original 3 nov 1781 (San Martín de Soto)", cite: "Diócesis de Santander · San Martín de Soto · Imgs 651–652 · S3HY-6SV7-GK1", url: "https://familysearch.org/ark:/61903/3:1:S3HY-6SV7-GK1?cc=2078544&wc=Q6MC-P2Z%3A357504401%2C360851901%2C357733502%2C360853201" }] },
    { id: "LVNF-JWC", name: "Juan Martínez", gen: 9, branch: "romero", role: "direct", grade: "lead", lifespan: "~1725 – <1793", placesSummary: "Villanueva de Carrales, Burgos (Gen 9 probada 1793!)", father: null, mother: null, spouses: ["LVNF-JZJ"], children: ["KNBZ-X99"], fsSourcesCount: 1, gapReason: "Probado en tinta en el bautismo de su nieto (18 jun 1793, Soto): «vecinos que fueron de el lugar de Villanueva de Carrales» (Alfoz de Bricia, Burgos).", summary: "Generación 9 en Burgos (Alfoz de Bricia): vecino de Villanueva de Carrales, ya difunto en junio de 1793.", anecdotes: ["La tinta de 1793 precisó su origen exacto en «Villanueva de Carrales» (Alfoz de Bricia, Burgos, justo al otro lado de la divisoria de Campoo)."], notes: [], timeline: [{ year: "1793", text: "Citado como abuelo paterno difunto, vecino que fue de Villanueva de Carrales.", meta: "DGS 004392826, img 864" }], sources: [{ title: "Bautismo nieto Ciriaco 18 jun 1793", cite: "DGS 004392826, img 864/1087 · S3HY-6SV7-CYD", url: "https://familysearch.org/ark:/61903/3:1:S3HY-6SV7-CYD?cc=2078544&wc=Q6MC-P2Z%3A357504401%2C360851901%2C357733502%2C360853201" }] },
    { id: "LVNF-JZJ", name: "Micaela Díez", gen: 9, branch: "romero", role: "direct", grade: "lead", lifespan: "~1730 – >1793", placesSummary: "Villanueva de Carrales, Burgos (Gen 9 probada 1793!)", father: null, mother: null, spouses: ["LVNF-JWC"], children: ["KNBZ-X99"], fsSourcesCount: 1, summary: "Generación 9 en Burgos: vecina viva en 1793 en el lugar de Villanueva de Carrales (Alfoz de Bricia).", notes: [], timeline: [{ year: "1793", text: "Citada viva como abuela paterna («y ella lo es de el lugar de Villanueva de Carrales»).", meta: "DGS 004392826, img 864" }], sources: [] },
    { id: "LVNF-JT9", name: "Francisco Antonio Rodríguez Cabanzón", gen: 9, branch: "romero", role: "direct", grade: "lead", lifespan: "3 nov 1730 – >1793", birth: "3 nov 1730 (baut. 10 nov, San Martín) · Soto, Hermandad de Campoo de Suso, Cantabria", residence: "Soto → Ormas («Hormas»), Campoo de Suso, Cantabria", placesSummary: "Soto y Ormas, Cantabria (Baut. 1730 leído!)", father: "CANT-JRC", mother: "CANT-DBM", spouses: ["LKSV-M9G"], children: ["KNBZ-X93"], fsSourcesCount: 4, hasAlert: false, gapReason: "Bautismo original del 10 nov 1730 leído en tinta (San Martín de Soto, img 460, nº 39): prueba a sus padres Juan Rodríguez Cabanzón y Doña María Josefa Bernarda Mantilla (Gen 10) y a sus 4 abuelos del siglo XVII (Gen 11!).", summary: "Nacido el 3 nov 1730 en Soto y vecino de Ormas (Campoo de Suso, Cantabria); documentado en cuatro partidas originales entre 1730 y 1793.", anecdotes: ["Su bautismo del 10 de noviembre de 1730 en San Martín de Soto (nº 39) enlaza directamente sus cuatro abuelos del siglo XVII con las partidas bautismales de sus padres de 1692 y 1697."], notes: [], timeline: [{ year: "1730", text: "3 nov (baut. 10 nov): nace en Soto, hijo legítimo de Juan Rodríguez Cabanzón y María Josefa Bernarda Mantilla; el acta nombra a sus cuatro abuelos del siglo XVII.", meta: "San Martín de Soto, Img 460, nº 39 (leído en tinta)" }, { year: "1757", text: "16 may: padre de Antonia en Soto.", meta: "San Martín de Soto, Img 551" }, { year: "1781", text: "3 nov: citado vecino de Ormas en la boda de su hija Antonia.", meta: "San Martín de Soto, Img 652" }, { year: "1793", text: "18 jun: citado vivo, vecino del lugar de Hormas, en el bautismo de su nieto Ciriaco.", meta: "San Martín de Soto, Img 864" }], sources: [{ title: "Bautismo original 10 nov 1730 (San Martín de Soto · ¡Gen 11!)", cite: "Diócesis de Santander · San Martín de Soto · Img 460/1087 · nº 39 · S3HY-6SV7-Z78", url: "https://familysearch.org/ark:/61903/3:1:S3HY-6SV7-Z78?cc=2078544&wc=Q6MC-P2Z%3A357504401%2C360851901%2C357733502%2C360853201" }, { title: "Bautismo hija Antonia 16 may 1757", cite: "Diócesis de Santander · San Martín de Soto · Img 551 · S3HY-6SV7-K4N", url: "https://familysearch.org/ark:/61903/3:1:S3HY-6SV7-K4N?cc=2078544&wc=Q6MC-P2Z%3A357504401%2C360851901%2C357733502%2C360853201" }] },
    { id: "CANT-JRC", name: "Juan Rodríguez Cabanzón", gen: 10, branch: "romero", role: "direct", grade: "lead", lifespan: "baut. 6 ago 1692 – <1757", birth: "baut. 6 ago 1692 · San Martín de Soto, Hermandad de Campoo de Suso, Cantabria", marriage: "1ª esposa Josefa Gutiérrez Carrera · 2ª boda 7 nov 1728 con D.ª Mª Josefa Bernarda Mantilla · Soto", placesSummary: "Soto, Cantabria (¡Bautismo 6 ago 1692 en tinta!)", father: "CANT-FRC", mother: "CANT-MDT", spouses: ["CANT-DBM"], children: ["LVNF-JT9"], fsSourcesCount: 4, summary: "Generación 10 en Cantabria: bautizado el 6 ago 1692 en San Martín de Soto, hijo de Francisco de Cabanzón y Doña María de Terán; casó primero con Josefa Gutiérrez Carrera y en segundas nupcias (1728) con Doña Mª Josefa Bernarda Mantilla García.", anecdotes: ["¡Primer manuscrito del siglo XVII de toda la colección (6 de agosto de 1692, f. 28v, nº 102)! El cura Ldo. D. Diego de Quevedo Hoyos anotó tratamiento expreso de «Doña» para su madre («Doña Mª de Terán») y para su madrina («Doña Ángela [?Cabanzón]»), junto al padrino Ldo. D. Roque Carrera."], notes: ["Su primera esposa, Josefa Gutiérrez Carrera, aparece como madrina en el bautismo de 1723 de María Mantilla Gutiérrez —quien años después casaría con el propio hijo de Juan, Francisco Antonio Rodríguez Cabanzón."], timeline: [{ year: "1692", text: "6 ago: bautizado en San Martín de Soto por el Ldo. D. Diego de Quevedo Hoyos, hijo legítimo de Francisco de Cabanzón y Doña María de Terán.", meta: "San Martín de Soto, Img 270/1087 · Folio 28v, nº 102 (leído en tinta)" }, { year: "1728", text: "7 nov: segundas nupcias en Soto con Doña Mª Josefa Bernarda Mantilla García.", meta: "Parroquia de San Martín de Soto" }, { year: "1730", text: "10 nov: padre de Francisco Antonio en San Martín de Soto.", meta: "Img 460, nº 39 (leído en tinta)" }, { year: "1757", text: "16 may: citado abuelo paterno en el bautismo de su nieta Antonia.", meta: "Img 551" }], sources: [{ title: "Bautismo original 6 ago 1692 (San Martín de Soto · ¡Siglo XVII!)", cite: "Diócesis de Santander · San Martín de Soto · Img 270/1087 · f. 28v, nº 102 · S3HY-6SV7-FF6", url: "https://familysearch.org/ark:/61903/3:1:S3HY-6SV7-FF6?cc=2078544&wc=Q6MC-P2Z%3A357504401%2C360851901%2C357733502%2C360853201" }, { title: "Bautismo hijo Francisco Antonio 10 nov 1730", cite: "San Martín de Soto · Img 460/1087 · S3HY-6SV7-Z78", url: "https://familysearch.org/ark:/61903/3:1:S3HY-6SV7-Z78?cc=2078544&wc=Q6MC-P2Z%3A357504401%2C360851901%2C357733502%2C360853201" }] },
    { id: "CANT-DBM", name: "Doña Mª Josefa Bernarda Mantilla García", gen: 10, branch: "romero", role: "direct", grade: "lead", lifespan: "baut. 30 ago 1697 – 15 feb 1745", birth: "baut. 30 ago 1697 · San Martín de Soto, Hermandad de Campoo de Suso, Cantabria", death: "15 feb 1745 · Soto, Hermandad de Campoo de Suso, Cantabria", marriage: "7 nov 1728 · San Martín de Soto, Cantabria", placesSummary: "Soto, Cantabria (¡Bautismo 30 ago 1697 en tinta!)", father: "CANT-RM", mother: "CANT-DMAM", spouses: ["CANT-JRC"], children: ["LVNF-JT9"], fsSourcesCount: 4, summary: "Generación 10 en Cantabria: bautizada el 30 ago 1697 en San Martín de Soto, hija de Roque Mantilla y Doña María Ana Mantilla y García; esposa de Juan Rodríguez Cabanzón (citada «D.ª Bernarda Mantilla difunta» en 1757).", anecdotes: ["Segundo manuscrito del siglo XVII leído en tinta original (30 de agosto de 1697, f. 32r, nº 118): bautizada por el Ldo. D. Francisco de Quevedo y apadrinada por D. Pedro García de Soto, recogiendo también el tratamiento de «Doña» para su madre («D.ª Mª Mantilla y García»)."], notes: [], timeline: [{ year: "1697", text: "30 ago: bautizada en San Martín de Soto, hija legítima de Roque Mantilla y Doña María Mantilla y García.", meta: "San Martín de Soto, Img 272/1087 · Folio 32r, nº 118 (leído en tinta)" }, { year: "1730", text: "10 nov: madre de Francisco Antonio en San Martín de Soto.", meta: "Img 460, nº 39 (leído en tinta)" }, { year: "1745", text: "15 feb: fallece en Soto.", meta: "Parroquia de San Martín de Soto" }, { year: "1757", text: "16 may: citada como «D.ª Bernarda Mantilla difunta» en el bautismo de su nieta Antonia.", meta: "Img 551" }], sources: [{ title: "Bautismo original 30 ago 1697 (San Martín de Soto · ¡Siglo XVII!)", cite: "Diócesis de Santander · San Martín de Soto · Img 272/1087 · f. 32r, nº 118 · S3HY-6SV7-L5W", url: "https://familysearch.org/ark:/61903/3:1:S3HY-6SV7-L5W?cc=2078544&wc=Q6MC-P2Z%3A357504401%2C360851901%2C357733502%2C360853201" }, { title: "Bautismo hijo Francisco Antonio 10 nov 1730", cite: "San Martín de Soto · Img 460/1087 · S3HY-6SV7-Z78", url: "https://familysearch.org/ark:/61903/3:1:S3HY-6SV7-Z78?cc=2078544&wc=Q6MC-P2Z%3A357504401%2C360851901%2C357733502%2C360853201" }] },
    { id: "CANT-FRC", name: "Francisco Rodríguez Cabanzón (mayor en días)", gen: 11, branch: "romero", role: "direct", grade: "lead", lifespan: "~1665 – 21 feb 1737", death: "21 feb 1737 · Soto, Hermandad de Campoo de Suso, Cantabria", placesSummary: "Soto, Cantabria (Siglo XVII · Actas 1692 y 1730!)", father: null, mother: null, spouses: ["CANT-MDT"], children: ["CANT-JRC"], fsSourcesCount: 2, summary: "Generación 11 (siglo XVII, Cantabria): vecino de Soto documentado como padre en 1692 («Francisco de Cabanzón») y abuelo paterno vivo en noviembre de 1730 («mayor en días») junto a Doña María de Terán.", anecdotes: ["¡Siglo XVII probado en tinta de 1692 y 1730! El calificativo «mayor en días» lo distinguía en 1730 de su nieto homónimo recién bautizado."], notes: [], timeline: [{ year: "1692", text: "6 ago: padre de Juan («Fr.co de Cabanzon») junto a Doña María de Terán, vecinos de Soto.", meta: "San Martín de Soto, Img 270 · f. 28v, nº 102 (leído en tinta)" }, { year: "1730", text: "10 nov: citado vivo como abuelo paterno («maior en dias») vecino de Soto.", meta: "San Martín de Soto, Img 460, nº 39" }], sources: [{ title: "Bautismo hijo Juan 6 ago 1692 (Siglo XVII)", cite: "San Martín de Soto · Img 270/1087 · f. 28v, nº 102 · S3HY-6SV7-FF6", url: "https://familysearch.org/ark:/61903/3:1:S3HY-6SV7-FF6?cc=2078544&wc=Q6MC-P2Z%3A357504401%2C360851901%2C357733502%2C360853201" }, { title: "Bautismo nieto Francisco Antonio 10 nov 1730", cite: "San Martín de Soto · Img 460/1087 · S3HY-6SV7-Z78", url: "https://familysearch.org/ark:/61903/3:1:S3HY-6SV7-Z78?cc=2078544&wc=Q6MC-P2Z%3A357504401%2C360851901%2C357733502%2C360853201" }] },
    { id: "CANT-MDT", name: "Doña María de Terán", gen: 11, branch: "romero", role: "direct", grade: "lead", lifespan: "~1668 – >1730", placesSummary: "Soto, Cantabria (Siglo XVII · «Doña» en tinta 1692!)", father: null, mother: null, spouses: ["CANT-FRC"], children: ["CANT-JRC"], fsSourcesCount: 2, summary: "Generación 11 (siglo XVII, Cantabria): esposa de Francisco Rodríguez Cabanzón (mayor en días), citada expresamente como «Doña Mª de Terán» en el bautismo de su hijo Juan (6 ago 1692) y aún viva en Soto en 1730.", anecdotes: ["La tinta de 1692 conserva su tratamiento hidalgo montañés de «Doña» («Doña Mª de Terán»), frecuente en los linajes solariegos de la Hermandad de Campoo de Suso."], notes: [], timeline: [{ year: "1692", text: "6 ago: madre de Juan («Doña Mª de Teran»), vecina de Soto.", meta: "San Martín de Soto, Img 270 · f. 28v, nº 102 (leído en tinta)" }, { year: "1730", text: "10 nov: citada viva como abuela paterna («Maria de Theran su lexitima muger»).", meta: "San Martín de Soto, Img 460, nº 39" }], sources: [{ title: "Bautismo hijo Juan 6 ago 1692 (Siglo XVII)", cite: "San Martín de Soto · Img 270/1087 · f. 28v, nº 102 · S3HY-6SV7-FF6", url: "https://familysearch.org/ark:/61903/3:1:S3HY-6SV7-FF6?cc=2078544&wc=Q6MC-P2Z%3A357504401%2C360851901%2C357733502%2C360853201" }] },
    { id: "CANT-RM", name: "Roque Mantilla", gen: 11, branch: "romero", role: "direct", grade: "lead", lifespan: "~1667 – 29 sep 1714", birth: "Natural de Soto, Hermandad de Campoo de Suso, Cantabria (Velación 1687)", death: "29 sep 1714 · Soto, Hermandad de Campoo de Suso, Cantabria", marriage: "20 jul 1687 (velación) · San Martín de Soto, Cantabria", placesSummary: "Soto, Cantabria (¡Velación 20 jul 1687 en tinta!)", father: null, mother: null, spouses: ["CANT-DMAM"], children: ["CANT-DBM"], fsSourcesCount: 3, summary: "Generación 11 (siglo XVII, Cantabria): natural y vecino de Soto, velado in facie Ecclesiae el 20 jul 1687 con Doña María Ana Mantilla García (natural de Morancas); padre de María Josefa (1697) y fallecido en Soto en 1714.", anecdotes: ["¡Manuscrito más antiguo de toda la colección (20 de julio de 1687, 340 años)! Su partida de velación en San Martín de Soto (Libro 5698, nº 27) lo acredita como natural de Soto y desvela que su esposa Doña María Mantilla García procedía del vecino lugar de Morancas (Campoo de Enmedio)."], notes: [], timeline: [{ year: "1687", text: "20 jul: velado in facie Ecclesiae en San Martín de Soto por el Ldo. D. Francisco García de Colmenares y Quevedo con Doña María Mantilla García (natural de Morancas); testigos Juan Mantilla y Pedro García de Soto.", meta: "San Martín de Soto, Libro 5698, Img 336 · nº 27 (leído en tinta)" }, { year: "1697", text: "30 ago: padre de María Josefa en San Martín de Soto junto a Doña María Mantilla y García.", meta: "San Martín de Soto, Img 272 · f. 32r, nº 118 (leído en tinta)" }, { year: "1714", text: "29 sep: fallece en Soto.", meta: "Parroquia de San Martín de Soto, Img 404" }, { year: "1730", text: "10 nov: citado como abuelo materno difunto, vecino que fue de Soto.", meta: "San Martín de Soto, Img 460, nº 39" }], sources: [{ title: "Velación original 20 jul 1687 (San Martín de Soto · ¡Siglo XVII!)", cite: "Diócesis de Santander · San Martín de Soto · Libro 5698, Img 336/1087 · nº 27 · S3HY-6SV7-XMS", url: "https://familysearch.org/ark:/61903/3:1:S3HY-6SV7-XMS?cc=2078544&wc=Q6MC-P2Z%3A357504401%2C360851901%2C357733502%2C360853201" }, { title: "Bautismo hija Mª Josefa 30 ago 1697 (Siglo XVII)", cite: "San Martín de Soto · Img 272/1087 · f. 32r, nº 118 · S3HY-6SV7-L5W", url: "https://familysearch.org/ark:/61903/3:1:S3HY-6SV7-L5W?cc=2078544&wc=Q6MC-P2Z%3A357504401%2C360851901%2C357733502%2C360853201" }] },
    { id: "CANT-DMAM", name: "Doña María Ana Mantilla García", gen: 11, branch: "romero", role: "direct", grade: "lead", lifespan: "~1667 – 9 may 1727", birth: "Natural de Morancas, Campoo de Enmedio, Cantabria (Velación 1687)", death: "9 may 1727 · Soto, Hermandad de Campoo de Suso, Cantabria", marriage: "20 jul 1687 (velación) · San Martín de Soto, Cantabria", placesSummary: "Morancas → Soto, Cantabria (¡Velación 20 jul 1687!)", father: null, mother: null, spouses: ["CANT-RM"], children: ["CANT-DBM"], fsSourcesCount: 3, summary: "Generación 11 (siglo XVII, Cantabria): natural de Morancas (Campoo de Enmedio), velada en Soto el 20 jul 1687 con Roque Mantilla; citada siempre con tratamiento de «Doña» en 1687, 1697 y 1730.", anecdotes: ["La tinta de su velación del 20 de julio de 1687 abrió un nuevo pueblo cántabro en la genealogía: «dª Maria Mantilla Garzia natural de el de Morancas» (a 6 km de Soto), con el apellido «Mlla» añadido en interlineado por el propio párroco.", "Morancas (Campoo de Enmedio) es hoy una pequeña aldea casi despoblada donde aún se alzan los restos de la espadaña barroca de su antigua iglesia parroquial de San Lorenzo, cuyos libros históricos se conservan en el Archivo Histórico Diocesano de Santander."], notes: [], timeline: [{ year: "1687", text: "20 jul: velada en San Martín de Soto con Roque Mantilla, constando natural de Morancas.", meta: "San Martín de Soto, Libro 5698, Img 336 · nº 27 (leído en tinta)" }, { year: "1697", text: "30 ago: madre de María Josefa («D.ª Mª M.lla y Garzia»), vecina de Soto.", meta: "San Martín de Soto, Img 272 · f. 32r, nº 118 (leído en tinta)" }, { year: "1727", text: "9 may: fallece en Soto.", meta: "Parroquia de San Martín de Soto, Img 726" }, { year: "1730", text: "10 nov: citada como abuela materna difunta («D.ª Maria Ana Mantilla»).", meta: "San Martín de Soto, Img 460, nº 39" }], sources: [{ title: "Velación original 20 jul 1687 (San Martín de Soto · ¡Siglo XVII!)", cite: "Diócesis de Santander · San Martín de Soto · Libro 5698, Img 336/1087 · nº 27 · S3HY-6SV7-XMS", url: "https://familysearch.org/ark:/61903/3:1:S3HY-6SV7-XMS?cc=2078544&wc=Q6MC-P2Z%3A357504401%2C360851901%2C357733502%2C360853201" }, { title: "Bautismo hija Mª Josefa 30 ago 1697 (Siglo XVII)", cite: "San Martín de Soto · Img 272/1087 · f. 32r, nº 118 · S3HY-6SV7-L5W", url: "https://familysearch.org/ark:/61903/3:1:S3HY-6SV7-L5W?cc=2078544&wc=Q6MC-P2Z%3A357504401%2C360851901%2C357733502%2C360853201" }] },
    { id: "LKSV-M9G", name: "María Mantilla Gutiérrez", gen: 9, branch: "romero", role: "direct", grade: "lead", lifespan: "18 abr 1723 – <1781", birth: "18 abr 1723 (baut. 26 abr, San Martín) · Soto, Hermandad de Campoo de Suso, Cantabria", placesSummary: "Soto, Cantabria (¡Bautismo 26 abr 1723 · Gen 10 y 11 en tinta!)", father: "CANT-JMA", mother: "CANT-MGC", spouses: ["LVNF-JT9"], children: ["KNBZ-X93"], fsSourcesCount: 3, gapReason: "Bautismo original del 26 abr 1723 leído en tinta (San Martín de Soto, f. 166r, nº 252): prueba en tinta a sus padres Juan Mantilla de la Aceba (menor en días) y María Gutiérrez Carrera (Gen 10) y a sus 4 abuelos del siglo XVII (Gen 11!).", summary: "Nacida el 18 abr 1723 en Soto (Campoo de Suso, Cantabria), hija de Juan Mantilla de la Aceba (menor en días) y María Gutiérrez Carrera; viuda de un matrimonio anterior antes de casar con Francisco Antonio Rodríguez Cabanzón.", anecdotes: ["¡Red familiar de aldea montañesa! Su bautismo del 26 de abril de 1723 revela que su madrina fue Josefa Gutiérrez Carrera —primera esposa de Juan Rodríguez Cabanzón—; décadas después, la ahijada María acabaría casando con el hijo de Juan, Francisco Antonio Rodríguez Cabanzón."], notes: [], timeline: [{ year: "1723", text: "18 abr (baut. 26 abr): nace en Soto, hija de Juan Mantilla de la Aceba (menor en días) y María Gutiérrez Carrera; el acta nombra a sus 4 abuelos del siglo XVII.", meta: "San Martín de Soto, Imgs 421–422 · Folio 166r, nº 252 (leído en tinta)" }, { year: "1757", text: "16 may: madre de Antonia en Soto (citada viuda de Manuel [?Lozano|?Alonso]).", meta: "San Martín de Soto, Img 551" }, { year: "1781", text: "3 nov: ya difunta al casar su hija Antonia.", meta: "San Martín de Soto, Img 652" }], sources: [{ title: "Bautismo original 26 abr 1723 (San Martín de Soto · ¡Gen 11!)", cite: "Diócesis de Santander · San Martín de Soto · Imgs 421–422/1087 · f. 166r, nº 252 · S3HY-6SV7-553", url: "https://familysearch.org/ark:/61903/3:1:S3HY-6SV7-553?cc=2078544&wc=SDPD-FMS%3A357504401%2C360851901%2C357733502%2C360853201" }] },
    { id: "CANT-JMA", name: "Juan Mantilla de la Aceba (menor en días)", gen: 10, branch: "romero", role: "direct", grade: "lead", lifespan: "~1690 – fallecido", placesSummary: "Soto, Cantabria (Gen 10 probada en tinta 1723!)", father: "CANT-JM", mother: "CANT-ICG", spouses: ["CANT-MGC"], children: ["LKSV-M9G"], fsSourcesCount: 1, summary: "Generación 10 en Cantabria: vecino de Soto, citado «Juan Mantilla de la Aseba menor en días» en el bautismo de su hija María (26 abr 1723); hijo de Juan Mantilla e Isabel Carrera García.", notes: [], timeline: [{ year: "1723", text: "26 abr: padre de María en San Martín de Soto («Juan Mantilla de la Aseba menor en dias»).", meta: "San Martín de Soto, Imgs 421–422 · f. 166r, nº 252 (leído en tinta)" }], sources: [{ title: "Bautismo hija María 26 abr 1723", cite: "San Martín de Soto · Imgs 421–422/1087 · f. 166r, nº 252 · S3HY-6SV7-553", url: "https://familysearch.org/ark:/61903/3:1:S3HY-6SV7-553?cc=2078544&wc=SDPD-FMS%3A357504401%2C360851901%2C357733502%2C360853201" }] },
    { id: "CANT-MGC", name: "María Gutiérrez Carrera", gen: 10, branch: "romero", role: "direct", grade: "lead", lifespan: "~1698 – fallecida", placesSummary: "Soto, Cantabria (Gen 10 probada en tinta 1723!)", father: "CANT-LGC", mother: "CANT-MI", spouses: ["CANT-JMA"], children: ["LKSV-M9G"], fsSourcesCount: 1, summary: "Generación 10 en Cantabria: vecina de Soto, esposa de Juan Mantilla de la Aceba (menor en días); hija de Lucas Gutiérrez Carrera (difunto en 1723) y María Ibáñez.", notes: [], timeline: [{ year: "1723", text: "26 abr: madre de María en San Martín de Soto.", meta: "San Martín de Soto, Imgs 421–422 · f. 166r, nº 252 (leído en tinta)" }], sources: [{ title: "Bautismo hija María 26 abr 1723", cite: "San Martín de Soto · Imgs 421–422/1087 · f. 166r, nº 252 · S3HY-6SV7-553", url: "https://familysearch.org/ark:/61903/3:1:S3HY-6SV7-553?cc=2078544&wc=SDPD-FMS%3A357504401%2C360851901%2C357733502%2C360853201" }] },
    { id: "CANT-JM", name: "Juan Mantilla", gen: 11, branch: "romero", role: "direct", grade: "lead", lifespan: "~1665 – >1723", placesSummary: "Soto, Cantabria (Siglo XVII · Acta 1723!)", father: null, mother: null, spouses: ["CANT-ICG"], children: ["CANT-JMA"], fsSourcesCount: 1, summary: "Generación 11 (siglo XVII, Cantabria): abuelo paterno probado en tinta en el bautismo de su nieta María (26 abr 1723), vecino de Soto junto a Isabel Carrera García.", notes: [], timeline: [{ year: "1723", text: "26 abr: citado abuelo paterno, vecino de Soto.", meta: "San Martín de Soto, f. 166r, nº 252 (leído en tinta)" }], sources: [{ title: "Bautismo nieta María 26 abr 1723", cite: "San Martín de Soto · Imgs 421–422/1087 · S3HY-6SV7-553", url: "https://familysearch.org/ark:/61903/3:1:S3HY-6SV7-553?cc=2078544&wc=SDPD-FMS%3A357504401%2C360851901%2C357733502%2C360853201" }] },
    { id: "CANT-ICG", name: "Isabel Carrera García", gen: 11, branch: "romero", role: "direct", grade: "lead", lifespan: "~1670 – >1723", placesSummary: "Soto, Cantabria (Siglo XVII · Acta 1723!)", father: null, mother: null, spouses: ["CANT-JM"], children: ["CANT-JMA"], fsSourcesCount: 1, summary: "Generación 11 (siglo XVII, Cantabria): abuela paterna probada en tinta (26 abr 1723), esposa de Juan Mantilla y vecina de Soto.", notes: [], timeline: [{ year: "1723", text: "26 abr: citada abuela paterna («Ysabel Carrera Garcia»), vecina de Soto.", meta: "San Martín de Soto, f. 166r, nº 252 (leído en tinta)" }], sources: [] },
    { id: "CANT-LGC", name: "Lucas Gutiérrez Carrera", gen: 11, branch: "romero", role: "direct", grade: "lead", lifespan: "~1665 – <1723", placesSummary: "Soto, Cantabria (Siglo XVII · Acta 1723!)", father: null, mother: null, spouses: ["CANT-MI"], children: ["CANT-MGC"], fsSourcesCount: 2, summary: "Generación 11 (siglo XVII, Cantabria): vecino de Soto, ya difunto en abril de 1723; esposo de María Ibáñez y padre de María y Josefa Gutiérrez Carrera (esta última bautizada el 27 mar 1695).", notes: [], timeline: [{ year: "1695", text: "27 mar: padre de Josefa Gutiérrez Carrera (futura 1ª esposa de Juan Rodríguez Cabanzón) en el mismo folio que el bautismo de 1697.", meta: "San Martín de Soto, Img 272 · f. 32r, nº 117" }, { year: "1723", text: "26 abr: citado abuelo materno difunto («Lucas Gutierrez Carrera difunto»).", meta: "San Martín de Soto, f. 166r, nº 252 (leído en tinta)" }], sources: [{ title: "Bautismo nieta María 26 abr 1723", cite: "San Martín de Soto · Imgs 421–422/1087 · S3HY-6SV7-553", url: "https://familysearch.org/ark:/61903/3:1:S3HY-6SV7-553?cc=2078544&wc=SDPD-FMS%3A357504401%2C360851901%2C357733502%2C360853201" }] },
    { id: "CANT-MI", name: "María Ibáñez", gen: 11, branch: "romero", role: "direct", grade: "lead", lifespan: "~1665 – >1723", placesSummary: "Soto, Cantabria (Siglo XVII · Acta 1723!)", father: null, mother: null, spouses: ["CANT-LGC"], children: ["CANT-MGC"], fsSourcesCount: 2, summary: "Generación 11 (siglo XVII, Cantabria): vecina de Soto, esposa de Lucas Gutiérrez Carrera y abuela materna probada en tinta de María Mantilla Gutiérrez (1723).", notes: [], timeline: [{ year: "1723", text: "26 abr: citada abuela materna, vecina de Soto.", meta: "San Martín de Soto, f. 166r, nº 252 (leído en tinta)" }], sources: [] },
    { id: "KVG9-3RV", name: "Don Antonio de Mérida", gen: 8, branch: "romero", role: "direct", grade: "lead", lifespan: "<1779 – fallecido", birth: "Sevilla, Andalucía", marriage: "1804 · Chiclana de la Frontera, Cádiz", residence: "Hacienda de Mérida, extramuros de San Fernando", placesSummary: "Sevilla → Chiclana → Hacienda de Mérida (Protocolo 1881!)", father: null, mother: null, spouses: ["KVG9-3RK"], children: ["KNBZ-X94"], fsSourcesCount: 1, summary: "Tratamiento de «Don» en el testamento notarial de 1881 de su hijo Don José Mérida Arriaza, otorgado en la «Hacienda nombrada de Mérida extramuros de San Fernando».", anecdotes: ["La familia dio nombre a una finca a las afueras de San Fernando: la «Hacienda nombrada de Mérida» (Protocolo 506, 7 dic 1881, DGS 007254206, imgs 1126–1127)."], notes: [], timeline: [{ year: "1881", text: "7 dic: citado con tratamiento de «don Antonio y doña Rafaela» en el testamento de su hijo en la Hacienda de Mérida.", meta: "Protocolo 506, imgs 1126–1127 (leído en tinta)" }], sources: [{ title: "Testamento hijo Don José Mérida Arriaza (7 dic 1881)", cite: "cc=1918906 · Protocolo 506, DGS 007254206, imgs 1126–1127 · Nº 563", url: "https://familysearch.org/ark:/61903/3:1:3QS7-994V-JQQQ?cc=1918906&wc=9JW3-T38%3A1047204501%2C1047204502%2C1047357901%2C1047358701" }] },
    { id: "KVG9-3RK", name: "Doña Rafaela Arriaza Facio", gen: 8, branch: "romero", role: "direct", grade: "lead", lifespan: "<1783 – 6 nov 1852", birth: "Chiclana de la Frontera, Cádiz", marriage: "1804 · Chiclana de la Frontera, Cádiz", death: "6 nov 1852 · San Fernando, Cádiz", placesSummary: "Chiclana → Hacienda de Mérida (Protocolo 1881!)", father: "LD33-GJ6", mother: "LD33-GKS", spouses: ["KVG9-3RV"], children: ["KNBZ-X94"], fsSourcesCount: 1, summary: "Natural de Chiclana de la Frontera; esposa de Don Antonio de Mérida («doña Rafaela» en el testamento de 1881).", notes: [], timeline: [{ year: "1881", text: "7 dic: citada como madre en el testamento de Don José Mérida Arriaza.", meta: "Protocolo 506, img 1127" }], sources: [] },
    { id: "LD33-GJ6", name: "Fernando Arriaza", gen: 9, branch: "romero", role: "direct", grade: "lead", lifespan: "1760 – fallecido", marriage: "~1780 · Chiclana de la Frontera, Cádiz", placesSummary: "Chiclana de la Frontera (Gen 9)", father: null, mother: null, spouses: ["LD33-GKS"], children: ["KVG9-3RK"], fsSourcesCount: 0, summary: "Generación 9 en Chiclana de la Frontera: padre de Doña Rafaela Arriaza Facio.", notes: [], timeline: [], sources: [] },
    { id: "LD33-GKS", name: "Magdalena Facio", gen: 9, branch: "romero", role: "direct", grade: "lead", lifespan: "1762 – fallecida", marriage: "~1780 · Chiclana de la Frontera, Cádiz", placesSummary: "Chiclana de la Frontera (Gen 9)", father: null, mother: null, spouses: ["LD33-GJ6"], children: ["KVG9-3RK"], fsSourcesCount: 0, summary: "Generación 9 en Chiclana de la Frontera: madre de Doña Rafaela Arriaza Facio.", notes: [], timeline: [], sources: [] },
    { id: "KNWK-T9V", name: "Giuseppe Villa / José Vila", gen: 8, branch: "romero", role: "direct", grade: "lead", lifespan: "~1790 – 9 may 1850", birth: "~1790 (60 años en may 1850) · San Giorgio di Bavari, Génova, Reino de Cerdeña", marriage: "12 abr 1817 · San Fernando", death: "9 may 1850 (reg. 10 may) · Patio de Cambiazo, San Fernando (hidropesía)", occupation: "Hortelano (Matrícula de Extranjero ~1844)", residence: "Patio de Cambiazo, San Fernando (llegó ~1810–11, 34 años res. en ~1844)", placesSummary: "San Giorgio di Bavari (Génova) → Patio de Cambiazo (Matrícula + Def. 1850!)", father: "KN4S-1QJ", mother: "KN47-ZX9", spouses: ["KNHW-DN7"], children: ["L84K-CQZ"], fsSourcesCount: 3, gapReason: "PROBADO EN TINTA POR 3 MANUSCRITOS (Acta 1843 + Matrícula de Extranjero ~1844 + Defunción 10 may 1850): prueba su origen en San Giorgio di Bavari (Reino de Cerdeña) y a sus padres genoveses Francisco y María Vila (Gen 9!). Marcado «Pista» solo hasta confirmar Gen 3→4 con el literal de 1928.", summary: "Hortelano genovés llegado a San Fernando en pleno Sitio de Cádiz (~1810–1811); en su Matrícula de Extranjero (~1844) declaró seguir bajo el pabellón del Reino de Cerdeña, y falleció en el Patio de Cambiazo el 9 may 1850.", anecdotes: ["¡Matrícula de Extranjero (~1844, DGS 004988682, img 603)! Compareció ante el Alcalde Constitucional declarando llevar 34 años en San Fernando (llegó hacia 1810–11, en pleno asedio napoleónico!), ser hortelano, padre de 9 hijos y «ser su voluntad continuar bajo el pabellón de su nación».", "Su defunción del 10 may 1850 (DGS 004988697, img 128) resuelve también la calle del acta de 1843: vivía en el «Patio de Cambiazo» (que llevaba el apellido de la histórica familia genovesa Cambiaso en San Fernando)."], notes: ["Falleció el 9 de mayo de 1850 en el Patio de Cambiazo (San Fernando)."], timeline: [{ year: "~1810–11", text: "Llega desde San Giorgio di Bavari (Génova) a San Fernando (34 años de residencia en ~1844).", meta: "Matrícula de Extranjero, DGS 004988682, img 603" }, { year: "~1844", text: "Matrícula de Extranjero ante el Alcalde Constitucional: hortelano, 9 hijos, opta por continuar bajo el pabellón del Reino de Cerdeña.", meta: "DGS 004988682, img 603/722 · 33S7-9RGW-SMS5 (leído en tinta)" }, { year: "1850", text: "9 may (reg. 10 may): fallece de hidropesía a los 60 años en el Patio de Cambiazo, sin testar; padres Francisco y María Vila, de San Jorge, Reino de Cerdeña.", meta: "DGS 004988697, img 128/1073 · Entry 8. En 10. (leído en tinta)" }], sources: [{ title: "Matrícula de Extranjero (~1844, Reino de Cerdeña)", cite: "DGS 004988682, img 603/722 · 33S7-9RGW-SMS5", url: "https://familysearch.org/ark:/61903/3:1:33S7-9RGW-SMS5?cc=2015325&wc=QD7V-CVW%3A377115001%2C377115002%2C377472301" }, { title: "Defunción original 10 may 1850 (Patio de Cambiazo · Gen 9 probada)", cite: "DGS 004988697, img 128/1073 · 8. En 10. · 33S7-9RGM-9K5Z", url: "https://familysearch.org/ark:/61903/3:1:33S7-9RGM-9K5Z?wc=QD7V-CJP%3A377115001%2C377115002%2C377721101%26cc%3D2015325&cc=2015325" }] },
    { id: "KN4S-1QJ", name: "Francisco Vila", gen: 9, branch: "romero", role: "direct", grade: "lead", lifespan: "~1765 – fallecido", birth: "Natural de San Giorgio di Bavari, Génova, Reino de Cerdeña (Def. 1850)", placesSummary: "San Giorgio di Bavari, Génova (Gen 9 probada 1850!)", father: null, mother: null, spouses: ["KN47-ZX9"], children: ["KNWK-T9V"], fsSourcesCount: 1, gapReason: "Probado en tinta en la defunción de su hijo José Vila (10 may 1850, DGS 004988697/128): «h.º de Fran.co y de M.ª Vila, nat.s de id. [S.n Jorge, Reyno de Cerdeña]».", summary: "Generación 9 en Génova: padre probado en tinta (1850) de Giuseppe Villa / José Vila.", notes: [], timeline: [{ year: "1850", text: "Citado como padre natural de San Jorge, Reino de Cerdeña.", meta: "DGS 004988697, img 128" }], sources: [{ title: "Defunción hijo José Vila 10 may 1850", cite: "DGS 004988697, img 128/1073 · 33S7-9RGM-9K5Z", url: "https://familysearch.org/ark:/61903/3:1:33S7-9RGM-9K5Z?wc=QD7V-CJP%3A377115001%2C377115002%2C377721101%26cc%3D2015325&cc=2015325" }] },
    { id: "KN47-ZX9", name: "María Vila", gen: 9, branch: "romero", role: "direct", grade: "lead", lifespan: "~1768 – fallecida", birth: "Natural de San Giorgio di Bavari, Génova, Reino de Cerdeña (Def. 1850)", placesSummary: "San Giorgio di Bavari, Génova (Gen 9 probada 1850!)", father: null, mother: null, spouses: ["KN4S-1QJ"], children: ["KNWK-T9V"], fsSourcesCount: 1, summary: "Generación 9 en Génova: madre probada en tinta (1850) de Giuseppe Villa / José Vila.", notes: [], timeline: [{ year: "1850", text: "Citada como madre natural de San Jorge, Reino de Cerdeña.", meta: "DGS 004988697, img 128" }], sources: [] },
    { id: "KNHW-DN7", name: "Mª Juana Teresa Sumarriba Riqueri", gen: 8, branch: "romero", role: "direct", grade: "lead", lifespan: "~1797 – fallecida", birth: "~1797 · San Fernando, Cádiz", marriage: "12 abr 1817 · San Fernando", placesSummary: "San Fernando (Matrícula ~1844 y Def. 1850)", father: "KNQN-QDL", mother: "KNQD-3DJ", spouses: ["KNWK-T9V"], children: ["L84K-CQZ"], fsSourcesCount: 2, summary: "Natural de San Fernando, esposa del genovés José Vila y madre de al menos 9 hijos (confirmada en la Matrícula ~1844 y en la defunción de 1850).", notes: [], timeline: [{ year: "~1844", text: "Citada como «Teresa Sumarriba nat.l de esta» en la Matrícula de Extranjero de su esposo.", meta: "DGS 004988682, img 603" }], sources: [] },
    { id: "KNQN-QDL", name: "Santiago Sumarriba Faicia", gen: 9, branch: "romero", role: "direct", grade: "lead", lifespan: "1774 – fallecido", marriage: "25 jul 1796 · San Fernando, Cádiz", placesSummary: "San Fernando (Gen 9)", father: null, mother: null, spouses: ["KNQD-3DJ"], children: ["KNHW-DN7"], fsSourcesCount: 0, summary: "Generación 9: casado en San Fernando el 25 jul 1796 con Teresa Biguera / Rigue López.", notes: [], timeline: [], sources: [] },
    { id: "KNQD-3DJ", name: "Teresa Biguera / Rigue López", gen: 9, branch: "romero", role: "direct", grade: "lead", lifespan: "1776 – fallecida", marriage: "25 jul 1796 · San Fernando, Cádiz", placesSummary: "San Fernando (Gen 9)", father: null, mother: null, spouses: ["KNQN-QDL"], children: ["KNHW-DN7"], fsSourcesCount: 0, summary: "Generación 9: esposa de Santiago Sumarriba Faicia y madre de Mª Juana Teresa Sumarriba Riqueri.", notes: [], timeline: [], sources: [] },
    { id: "LKKR-6YT", name: "Rafael Sucino Lanceta", gen: 6, branch: "romero", role: "direct", grade: "lead", lifespan: "4 ago 1828 – 21 nov 1896", birth: "4 ago 1828 · San Fernando, Cádiz", marriage: "18 jun 1850 · Parroquia Diocesana, San Fernando", death: "21 nov 1896 · San Fernando, Cádiz", occupation: "Hortelano (1864)", residence: "Calle de Huerta del Placer, San Fernando (1864)", placesSummary: "San Fernando · Boleta 1850 y Acta 1864 leídas!", father: "K23J-KD5", mother: "K23J-K62", spouses: ["KNR4-7MM"], children: ["KHCB-M2P"], fsSourcesCount: 12, gapReason: "Enlace interno PROBADO en tinta (matrimonio 18 jun 1850, 004988697/31 + nacimiento oct 1864, 004988699/88); marcado «Pista» solo hasta que el literal de 1928 confirme el salto Gen 3→4.", summary: "Hortelano de la Huerta del Placer en San Fernando; casado el 18 jun 1850 con Mª del Carmen Lagóstena Añino y padre de 13 hijos.", anecdotes: ["La boleta parroquial original (DGS 004988697, img 31) confirma la fecha exacta de su boda: se casaron el 18 de junio de 1850 en la Parroquia Diocesana de San Fernando.", "En octubre de 1864 (DGS 004988699, img 88) consta como hortelano en la «calle de Huerta del Placer», hijo de Antonio Sucino y Dolores Lanceta (ambos naturales de El Puerto de Santa María)."], notes: [], timeline: [{ year: "1850", text: "18 jun: contrae matrimonio con Mª Lagóstena en la Parroquia Diocesana de San Fernando.", meta: "DGS 004988697, img 31 (leído en tinta)" }, { year: "1864", text: "Oct: hortelano en calle de Huerta del Placer; el acta nombra a los 4 abuelos (Sucino/Lanceta de Pto. Sta. María y Lagóstena de Génova/Añino).", meta: "DGS 004988699, img 88 (leído en tinta)" }], sources: [{ title: "Boleta matrimonio 18 jun 1850 (San Fernando)", cite: "DGS 004988697, img 31/1073 · 33SQ-GRGM-9G9W", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRGM-9G9W?cc=2015325&wc=QD7V-CJP%3A377115001%2C377115002%2C377721101&i=30" }, { title: "Acta nacimiento oct 1864 (Huerta del Placer)", cite: "DGS 004988699, img 88/988 · 33SQ-GRL9-H5J", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRL9-H5J?cc=2015325&wc=QD7V-CVM%3A377115001%2C377115002%2C377744803&i=87" }] },
    { id: "KNR4-7MM", name: "Mª del Carmen Lagóstena Añino", gen: 6, branch: "romero", role: "direct", grade: "lead", lifespan: "25 feb 1821 – 6 abr 1906", birth: "25 feb 1821 · San Fernando, Cádiz", marriage: "18 jun 1850 · Parroquia Diocesana, San Fernando", death: "6 abr 1906 · San Fernando, Cádiz", residence: "Calle de Huerta del Placer, San Fernando (1864)", placesSummary: "San Fernando · Boleta 1850 y Acta 1864 leídas!", father: "KGSB-KTJ", mother: "KGSB-K1D", spouses: ["LKKR-6YT"], children: ["KHCB-M2P"], fsSourcesCount: 16, gapReason: "Enlace interno PROBADO en tinta (1850 + 1864); marcado «Pista» solo hasta confirmar Gen 3→4 con el literal de 1928.", summary: "Hija del inmigrante genovés Francisco Lagóstena Migliona; vivió 85 años en San Fernando y fue madre de 13 hijos.", anecdotes: ["Vivió 85 años (1821–1906) y el acta original de octubre de 1864 (DGS 004988699, img 88) confirma a sus padres Francisco Lagóstena (Génova) y Francisca Añino (San Fernando)."], notes: [], timeline: [{ year: "1850", text: "18 jun: se casa con Rafael Susino en la Parroquia Diocesana.", meta: "DGS 004988697, img 31" }, { year: "1864", text: "Residente en calle de Huerta del Placer junto a Rafael Sucino.", meta: "DGS 004988699, img 88" }], sources: [{ title: "Acta nacimiento oct 1864 (Huerta del Placer)", cite: "DGS 004988699, img 88/988 · 33SQ-GRL9-H5J", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRL9-H5J?cc=2015325&wc=QD7V-CVM%3A377115001%2C377115002%2C377744803&i=87" }] },
    { id: "K23J-KD5", name: "Antonio Sucino Marín", gen: 7, branch: "romero", role: "direct", grade: "lead", lifespan: "~1802 – fallecido", birth: "~1802 · El Puerto de Santa María, Cádiz", placesSummary: "El Puerto de Santa María → San Fernando (Acta 1864!)", father: "LC3F-YM2", mother: "M8JY-59R", spouses: ["K23J-K62"], children: ["LKKR-6YT"], fsSourcesCount: 1, gapReason: "Enlace interno PROBADO en tinta como abuelo paterno natural de El Puerto de Santa María (oct 1864, 004988699/88); pendiente de literal 1928 para Gen 3→4.", summary: "Natural de El Puerto de Santa María; padre probado en tinta (1864) de Rafael Sucino Lanceta.", notes: [], timeline: [{ year: "1864", text: "Nombrado abuelo paterno natural de «P.to de S.ta Mª, Cádiz».", meta: "DGS 004988699, img 88" }], sources: [{ title: "Acta nacimiento nieto oct 1864", cite: "DGS 004988699, img 88/988 · 33SQ-GRL9-H5J", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRL9-H5J?cc=2015325&wc=QD7V-CVM%3A377115001%2C377115002%2C377744803&i=87" }] },
    { id: "K23J-K62", name: "Mª Dolores Lanceta Moreno", gen: 7, branch: "romero", role: "direct", grade: "lead", lifespan: "30 may 1800 – 21 abr 1866", birth: "30 may 1800 · El Puerto de Santa María, Cádiz", death: "21 abr 1866 · Cádiz", placesSummary: "El Puerto de Santa María → Cádiz (Acta 1864!)", father: "LHTC-56W", mother: "LHTC-5L7", spouses: ["K23J-KD5"], children: ["LKKR-6YT"], fsSourcesCount: 1, gapReason: "Enlace interno PROBADO en tinta como abuela paterna natural de El Puerto de Santa María (oct 1864, 004988699/88); pendiente de literal 1928 para Gen 3→4.", summary: "Natural de El Puerto de Santa María; madre probada en tinta (1864) de Rafael Sucino Lanceta.", notes: [], timeline: [{ year: "1864", text: "Nombrada abuela paterna natural de «P.to de S.ta Mª, Cádiz».", meta: "DGS 004988699, img 88" }], sources: [{ title: "Acta nacimiento nieto oct 1864", cite: "DGS 004988699, img 88/988 · 33SQ-GRL9-H5J", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRL9-H5J?cc=2015325&wc=QD7V-CVM%3A377115001%2C377115002%2C377744803&i=87" }] },
    { id: "KGSB-KTJ", name: "Francisco Lagóstena Migliona", gen: 7, branch: "romero", role: "direct", grade: "lead", lifespan: "1782 – 15 ene 1872", birth: "1782 · Gallaneto, Campomorone, Génova, Liguria, Italia", marriage: "14 jun 1819 · San Fernando, Cádiz", death: "15 ene 1872 · San Fernando, Cádiz", occupation: "Hortelano · Arrendatario (Huerta del Contrabandista ó del Redondito)", placesSummary: "Gallaneto (Génova) → San Fernando · Actas 1843, 1864 y 1869!", father: "KD78-SC8", mother: "KD1K-3ZD", spouses: ["KGSB-K1D"], children: ["KNR4-7MM"], fsSourcesCount: 38, gapReason: "Enlace interno PROBADO en tinta por 3 manuscritos (1843, 1864 y Protocolo 1869); marcado «Pista» en el abanico solo hasta que el literal de 1928 confirme el salto Gen 3→4.", summary: "Hortelano genovés nacido en Gallaneto (Campomorone, Liguria) hacia 1782; vivió en la Huerta del Contrabandista ó del Redondito hasta los 90 años.", anecdotes: ["El 2 de octubre de 1843 (DGS 004988695, img 851) consta al nacer su hija Ángela como «Fran.co Lagostena, nat.l de Gallaneto en Genova, Hortelano», hijo de Domingo Lagóstena y María [?Migliona], de Gallaneto.", "El 16 de julio de 1869, con 86 años e «impedido por su avanzada edad», el notario Emilio Casas tuvo que desplazarse en persona hasta su «Huerta nombrada del Contrabandista ó del Redondito» para redactar la venta de sus vacas y bueyes (Protocolo 453, imgs 692–693)."], notes: ["En la escritura de 1869 figura como «Francisco Lagostena y Arcangel» (por su madre Ángela Mª Arcangela Migliona)."], timeline: [{ year: "1782", text: "Nace en Gallaneto, Campomorone, Génova, Italia.", meta: "Acta de 2 oct 1843" }, { year: "1819", text: "Se casa el 14 jun con Francisca Damiana Añino Almagro en San Fernando.", meta: "Libro de Matrimonios 12/281" }, { year: "1843", text: "2 oct: nace su hija Ángela en la Huerta; el acta confirma su origen en Gallaneto (Génova) y a los 4 abuelos.", meta: "DGS 004988695, img 851 (leído en tinta)" }, { year: "1869", text: "16 jul: otorga escritura de venta de ganado en la Huerta del Contrabandista ó del Redondito (86 años).", meta: "Protocolo 453, imgs 692–693 (leído en tinta)" }, { year: "1872", text: "Fallece el 15 de enero en San Fernando (90 años).", meta: "Libro de Defunciones 29/268" }], sources: [{ title: "Nacimiento hija Ángela 2 oct 1843 (Gallaneto, Génova)", cite: "DGS 004988695, img 851/1011 · 33SQ-GRLT-2SR", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRLT-2SR?cc=2015325&wc=QD7V-CV3%3A377115001%2C377115002%2C377691001&i=850" }, { title: "Protocolo notarial 16 jul 1869 (Huerta del Contrabandista)", cite: "cc=1918906 · Protocolo 453, imgs 692–693 · 3QS7-89W7-G2CW", url: "https://www.familysearch.org/ark:/61903/3:1:3QS7-89W7-G2CW?cc=1918906&wc=9JW3-C66%3A1047204501%2C1047204502%2C1047353701%2C1047353801&i=691" }] },
    { id: "KGSB-K1D", name: "Francisca Damiana Añino Almagro", gen: 7, branch: "romero", role: "direct", grade: "lead", lifespan: "27 sep 1800 – 25 abr 1879", birth: "27 sep 1800 · San Fernando, Cádiz", marriage: "14 jun 1819 · San Fernando", death: "25 abr 1879 · San Fernando (catarro pulmonar)", placesSummary: "San Fernando · Actas 1843 y 1864 leídas!", father: "L849-Y7W", mother: "KNR4-7SG", spouses: ["KGSB-KTJ"], children: ["KNR4-7MM"], fsSourcesCount: 36, gapReason: "Enlace interno PROBADO en tinta (1843 + 1864); marcado «Pista» hasta confirmar Gen 3→4 con el literal de 1928.", summary: "Natural de San Fernando; esposa de Francisco Lagóstena Migliona y madre de 10 hijos.", anecdotes: ["El acta de nacimiento de su hija Ángela (2 oct 1843, DGS 004988695, img 851) confirma a sus padres: Manuel Añino (natural de Cádiz) y María Almagro (natural de San Fernando)."], notes: [], timeline: [{ year: "1843", text: "2 oct: madre de Ángela en San Fernando; el acta prueba su filiación Añino–Almagro.", meta: "DGS 004988695, img 851" }], sources: [{ title: "Nacimiento hija Ángela 2 oct 1843", cite: "DGS 004988695, img 851/1011 · 33SQ-GRLT-2SR", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRLT-2SR?cc=2015325&wc=QD7V-CV3%3A377115001%2C377115002%2C377691001&i=850" }] },
    { id: "LC3F-YM2", name: "Juan María Sucino Carreba", gen: 8, branch: "romero", role: "direct", grade: "lead", lifespan: "1782 – fallecido", marriage: "2 dic 1802 · San Fernando", placesSummary: "San Fernando, Cádiz", father: "L6QQ-9Y4", mother: "L6QQ-SMM", spouses: ["M8JY-59R"], children: ["K23J-KD5"], fsSourcesCount: 0, summary: "Padre de Antonio Sucino Marín (casado en San Fernando el 2 dic 1802); hijo de Blas Sucino y Gertrudis Caneva.", notes: [], timeline: [], sources: [] },
    { id: "M8JY-59R", name: "Antonia María Marín Patrón", gen: 8, branch: "romero", role: "direct", grade: "lead", lifespan: "1783 – fallecida", marriage: "2 dic 1802 · San Fernando", placesSummary: "San Fernando, Cádiz", father: "L6QQ-SSR", mother: "L6QQ-SWW", spouses: ["LC3F-YM2"], children: ["K23J-KD5"], fsSourcesCount: 0, summary: "Madre de Antonio Sucino Marín; hija de Sebastián Marín y Mª del Carmen Patrón.", notes: [], timeline: [], sources: [] },
    { id: "LHTC-56W", name: "Francisco Lanceta", gen: 8, branch: "romero", role: "direct", grade: "lead", lifespan: "1780 – fallecido", placesSummary: "San Fernando, Cádiz", father: null, mother: null, spouses: ["LHTC-5L7"], children: ["K23J-K62"], fsSourcesCount: 0, summary: "Padre de Mª Dolores Lanceta Moreno.", notes: [], timeline: [], sources: [] },
    { id: "LHTC-5L7", name: "Mª de los Milagros Moreno", gen: 8, branch: "romero", role: "direct", grade: "lead", lifespan: "1785 – fallecida", placesSummary: "San Fernando, Cádiz", father: null, mother: null, spouses: ["LHTC-56W"], children: ["K23J-K62"], fsSourcesCount: 0, summary: "Madre de Mª Dolores Lanceta Moreno.", notes: [], timeline: [], sources: [] },
    { id: "KD78-SC8", name: "Domingo Cayetano Lagóstena", gen: 8, branch: "romero", role: "direct", grade: "lead", lifespan: "1756 – fallecido", marriage: "~1781 · Gallaneto, Génova, Liguria, Italia", placesSummary: "Gallaneto, Génova, Italia (Acta 1843!)", father: null, mother: null, spouses: ["KD1K-3ZD"], children: ["KGSB-KTJ"], fsSourcesCount: 7, gapReason: "Probado en tinta como natural de Gallaneto en Génova (2 oct 1843, 004988695/851); pendiente de literal 1928 para Gen 3→4.", summary: "Padre genovés de Francisco Lagóstena Migliona, confirmado natural de Gallaneto (Génova) en el acta original de 1843.", notes: [], timeline: [{ year: "1843", text: "Nombrado abuelo paterno natural de Gallaneto en Génova.", meta: "DGS 004988695, img 851" }], sources: [{ title: "Nacimiento nieta Ángela 2 oct 1843", cite: "DGS 004988695, img 851/1011 · 33SQ-GRLT-2SR", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRLT-2SR?cc=2015325&wc=QD7V-CV3%3A377115001%2C377115002%2C377691001&i=850" }] },
    { id: "KD1K-3ZD", name: "Ángela Mª Arcangela Migliona", gen: 8, branch: "romero", role: "direct", grade: "lead", lifespan: "1760 – fallecida", marriage: "~1781 · Gallaneto, Génova, Liguria, Italia", placesSummary: "Gallaneto, Génova, Italia (Acta 1843!)", father: null, mother: null, spouses: ["KD78-SC8"], children: ["KGSB-KTJ"], fsSourcesCount: 2, gapReason: "Probada en tinta como natural de Gallaneto en Génova (2 oct 1843, 004988695/851); pendiente de literal 1928 para Gen 3→4.", summary: "Madre genovesa de Francisco Lagóstena Migliona, confirmada en el acta original de 1843.", notes: [], timeline: [{ year: "1843", text: "Nombrada abuela paterna natural de Gallaneto en Génova.", meta: "DGS 004988695, img 851" }], sources: [{ title: "Nacimiento nieta Ángela 2 oct 1843", cite: "DGS 004988695, img 851/1011 · 33SQ-GRLT-2SR", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRLT-2SR?cc=2015325&wc=QD7V-CV3%3A377115001%2C377115002%2C377691001&i=850" }] },
    { id: "L849-Y7W", name: "Manuel Añino Copelo", gen: 8, branch: "romero", role: "direct", grade: "lead", lifespan: "1778 – 28 feb 1851", birth: "1778 · Ciudad de Cádiz", death: "28 feb 1851 · Hospital de San José, San Fernando (Hidropesía de pecho)", occupation: "Hortelano", placesSummary: "Cádiz → San Fernando · Defunción 1851 leída!", father: "KNR4-7HL", mother: "L849-Y4F", spouses: ["KNR4-7SG"], children: ["KGSB-K1D"], fsSourcesCount: 18, gapReason: "Enlace interno PROBADO en tinta (defunción 28 feb 1851, 004988697/294 + acta 1843, 004988695/851); marcado «Pista» solo hasta que el literal de 1928 confirme Gen 3→4.", summary: "Natural de la Ciudad de Cádiz, viudo de María Almagro, hijo de Antonio Añino (jornalero) y Ana Mª Copelo, naturales de Génova, Reino de Cerdeña.", anecdotes: ["Falleció el 28 de febrero de 1851 de hidropesía de pecho en el Hospital de Caridad de San José sin testar (DGS 004988697, img 294); el acta original confirma que sus padres eran naturales de «Génova, Reyno de Cerdeña»."], notes: [], timeline: [{ year: "1843", text: "2 oct: nombrado abuelo materno natural de Cádiz en el nacimiento de su nieta Ángela.", meta: "DGS 004988695, img 851" }, { year: "1851", text: "28 feb: fallece en el Hospital de San José (hidropesía de pecho), viudo de María Almagro, hijo de Antonio Añino y Ana Mª Copelo (Génova, Reino de Cerdeña).", meta: "DGS 004988697, img 294 (leído en tinta)" }], sources: [{ title: "Defunción original 28 feb 1851 (Hospital de San José)", cite: "DGS 004988697, img 294/1073 · #6 En 28 · 33S7-9RGM-9V4C", url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RGM-9V4C?cc=2015325&wc=QD7V-CJP%3A377115001%2C377115002%2C377721101&i=293" }] },
    { id: "KNR4-7SG", name: "Mª Micaela Almagro Rodríguez", gen: 8, branch: "romero", role: "direct", grade: "lead", lifespan: "21 mar 1777 – 9 may 1842", birth: "21 mar 1777 · San Fernando (Bautismos 11/96)", death: "9 may 1842 · Calle de Caserones nº 2, San Fernando (pulmonía)", residence: "Calle Chozas nº 12 (1838) → Calle de Caserones nº 2 (1842)", placesSummary: "San Fernando · Conflicto 1842 aclarado!", father: "L8WP-J54", mother: "L8WP-JRC", spouses: ["L849-Y7W"], children: ["KGSB-K1D"], fsSourcesCount: 7, hasAlert: false, gapReason: "Nota documental: las notas parroquiales de la Iglesia Mayor (Bautismos 11/96, Matrimonios 9/261, Alcalá Matrimonios 12/37 de 1756) respaldan a Cristóbal Almagro × Mª Josefa Rodríguez; el acta municipal de 1842 («Ant.º Almagro y Mª García») no tenía pariente firmante.", summary: "Natural de San Fernando, esposa de Manuel Añino Copelo; falleció de pulmonía el 9 may 1842 en Calle de Caserones nº 2 (65 años, sin testar).", anecdotes: ["En su defunción municipal de 1842 (Nº 171) el escribiente anotó «No tiene pariente q.e firme» y escribió erróneamente «Ant.º Almagro y Mª García»; las notas parroquiales de la Iglesia Mayor (Bautismos 11/96 y Matrimonios 9/261) confirman que sus padres reales fueron Cristóbal Almagro y Mª Josefa Rodríguez (casados en Alcalá de los Gazules en 1756, Libro 12/37)."], notes: [], timeline: [{ year: "1838", text: "Reside con Manuel Añino en Calle Chozas nº 12.", meta: "Registros parroquiales de San Fernando" }, { year: "1842", text: "9 may: fallece de pulmonía en Calle de Caserones nº 2 (65 años, casada, no testó; acta municipal sin pariente firmante).", meta: "DGS 004988695, img 468/1011 · Nº 171 (leído en tinta)" }, { year: "1843", text: "Nombrada abuela materna natural de San Fernando.", meta: "DGS 004988695, img 851" }, { year: "1851", text: "Citada como difunta esposa en la defunción de Manuel Añino.", meta: "DGS 004988697, img 294" }], sources: [{ title: "Defunción original 9 may 1842 (Nº 171, C/ Caserones nº 2)", cite: "DGS 004988695, img 468/1011 · Nº 171 · 33SQ-GRLT-GB2", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRLT-GB2?cc=2015325&wc=QD7V-CV3%3A377115001%2C377115002%2C377691001&i=467" }, { title: "Defunción esposo Manuel Añino 28 feb 1851", cite: "DGS 004988697, img 294/1073 · 33S7-9RGM-9V4C", url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RGM-9V4C?cc=2015325&wc=QD7V-CJP%3A377115001%2C377115002%2C377721101&i=293" }] },

    // GEN 9 & GEN 10 (1702!) IN SUCINO / AÑINO / ALMAGRO LEAD LINE
    { id: "L6QQ-9Y4", name: "Blas Sucino", gen: 9, branch: "romero", role: "direct", grade: "lead", lifespan: "1761 – fallecido", placesSummary: "San Fernando (pista Sucino)", father: null, mother: null, spouses: ["L6QQ-SMM"], children: ["LC3F-YM2"], fsSourcesCount: 0, summary: "Padre de Juan María Sucino Carreba.", notes: [], timeline: [], sources: [] },
    { id: "L6QQ-SMM", name: "Gertrudis Caneva", gen: 9, branch: "romero", role: "direct", grade: "lead", lifespan: "1770 – fallecida", placesSummary: "Origen ligur («Caneva» · pista)", father: null, mother: null, spouses: ["L6QQ-9Y4"], children: ["LC3F-YM2"], fsSourcesCount: 0, summary: "Madre de Juan María Sucino Carreba (apellido genovés Caneva/Caneba).", notes: [], timeline: [], sources: [] },
    { id: "L6QQ-SSR", name: "Sebastián Marín", gen: 9, branch: "romero", role: "direct", grade: "lead", lifespan: "1765 – fallecido", placesSummary: "San Fernando (pista Sucino)", father: null, mother: null, spouses: ["L6QQ-SWW"], children: ["M8JY-59R"], fsSourcesCount: 0, summary: "Padre de Antonia María Marín Patrón.", notes: [], timeline: [], sources: [] },
    { id: "L6QQ-SWW", name: "Mª del Carmen Patrón", gen: 9, branch: "romero", role: "direct", grade: "lead", lifespan: "1767 – fallecida", placesSummary: "San Fernando (pista Sucino)", father: null, mother: null, spouses: ["L6QQ-SSR"], children: ["M8JY-59R"], fsSourcesCount: 0, summary: "Madre de Antonia María Marín Patrón.", notes: [], timeline: [], sources: [] },
    { id: "KNR4-7HL", name: "Antonio Añino Marcenaro", gen: 9, branch: "romero", role: "direct", grade: "lead", lifespan: "~1739 – may 1791", birth: "~1739 (52 años en may 1791) · Ciudad y República de Génova, Italia", marriage: "~1766 · Isla de León (25 años de casado en 1791)", death: "Tras 9 may 1791 · Villa de la Real Isla de León (San Fernando)", placesSummary: "Génova (Italia) → San Fernando · Testamento 1791 leído!", father: "LYBP-TYT", mother: "LYBP-TX6", spouses: ["L849-Y4F"], children: ["L849-Y7W"], fsSourcesCount: 12, gapReason: "TESTAMENTO DE 9 MAY 1791 LEÍDO EN TINTA (Protocolo 100, imgs 48–54, sello de Carlos IV): prueba su origen en la República de Génova y a sus padres Josef y María Marcenara (Gen 10!). Marcado «Pista» solo hasta que el literal de 1928 confirme Gen 3→4.", summary: "Genovés nacido hacia 1739; otorgó testamento enfermo en cama el 9 de mayo de 1791 en la Isla de León firmando de su puño y letra «Antonio Agnino».", anecdotes: ["¡Firma autógrafa de 1791! En su testamento bajo sello real de Carlos IV (9 may 1791, Protocolo 100) se declara «natural de la Ciudad y República de Génova, hijo de Josef y de María Marcenara», nombra a sus 10 hijos vivos y a su nieta Catalina, y firma con su grafía italiana original: «Antonio Agnino»."], notes: [], timeline: [{ year: "~1739", text: "Nace en la Ciudad y República de Génova (52 años en 1791).", meta: "Testamento 9 may 1791" }, { year: "1791", text: "9 may: otorga testamento enfermo en cama en la Real Isla de León, firmando «Antonio Agnino».", meta: "Protocolo 100, imgs 48–54 (leído en tinta)" }], sources: [{ title: "Testamento original 9 may 1791 (sello Carlos IV)", cite: "cc=1918906 · Protocolo 100, imgs 48–54 · 33S7-9GT3-7J", url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9GT3-7J?cc=1918906&i=47" }] },
    { id: "L849-Y4F", name: "Ana Mª Francisca Copela Farona", gen: 9, branch: "romero", role: "direct", grade: "lead", lifespan: "1745 – fallecida", birth: "~1745 · Parroquia de San Juan de Prè, Génova, Italia", marriage: "1766 · Sestri Levante, Génova, Italia", placesSummary: "Génova (San Juan de Prè) → San Fernando · 13 fuentes", father: "LYBP-TBX", mother: "LYBP-YZL", spouses: ["KNR4-7HL"], children: ["L849-Y7W"], fsSourcesCount: 13, summary: "Nacida en la Parroquia de San Juan de Prè (Génova, Italia) hacia 1745; esposa de Antonio Añino Marcenaro.", notes: [], timeline: [], sources: [] },
    { id: "L8WP-J54", name: "Cristóbal Manuel Almagro Corrales", gen: 9, branch: "romero", role: "direct", grade: "lead", lifespan: "7 ago 1734 – fallecido", birth: "7 ago 1734 (baut. 13 ago) · Alcalá de los Gazules, Cádiz", marriage: "1756 · Alcalá de los Gazules (Libro de Matrimonios 12/37)", placesSummary: "Alcalá de los Gazules · Cita parroquial 12/37", father: "KN9P-8M4", mother: "KH2T-1M8", spouses: ["L8WP-JRC"], children: ["KNR4-7SG"], fsSourcesCount: 0, hasAlert: false, summary: "Natural de Alcalá de los Gazules (1734); citado por investigación parroquial en el Libro de Matrimonios 12/37 (1756, Alcalá) y en el bautismo 11/96 de su hija en San Fernando.", notes: ["Pendiente de inspección directa de la imagen parroquial de 1756 y del enlace a Cortes de la Frontera (1672)."], timeline: [], sources: [] },
    { id: "L8WP-JRC", name: "Mª Josefa Rodríguez Berena", gen: 9, branch: "romero", role: "direct", grade: "lead", lifespan: "1736 – fallecida", birth: "1736 · Alcalá de los Gazules, Cádiz", marriage: "21 mar 1757 · Alcalá de los Gazules", placesSummary: "Alcalá de los Gazules, Cádiz", father: "KC8V-4TP", mother: "L6QQ-S19", spouses: ["L8WP-J54"], children: ["KNR4-7SG"], fsSourcesCount: 1, summary: "Esposa de Cristóbal Manuel Almagro Corrales; hija de Pedro Rodríguez y María Berena.", notes: [], timeline: [], sources: [] },
    { id: "LYBP-TYT", name: "Giuseppe Agnino", gen: 10, branch: "romero", role: "direct", grade: "lead", lifespan: "~1715 – fallecido", placesSummary: "Génova, Liguria, Italia · 9 fuentes (Gen 10)", father: null, mother: null, spouses: ["LYBP-TX6"], children: ["KNR4-7HL"], fsSourcesCount: 9, summary: "Generación 10 (~1715): padre genovés de Antonio Añino Marcenaro (pista Sucino–Lagóstena).", notes: [], timeline: [], sources: [] },
    { id: "LYBP-TX6", name: "Maria Marcenaro", gen: 10, branch: "romero", role: "direct", grade: "lead", lifespan: "~1715 – fallecida", placesSummary: "Liguria / Génova, Italia (Gen 10)", father: null, mother: null, spouses: ["LYBP-TYT"], children: ["KNR4-7HL"], fsSourcesCount: 0, summary: "Generación 10 (1715): madre genovesa de Antonio Añino Marcenaro.", notes: [], timeline: [], sources: [] },
    { id: "LYBP-TBX", name: "Jacobo Copela", gen: 10, branch: "romero", role: "direct", grade: "lead", lifespan: "1720 – fallecido", placesSummary: "Génova, Italia (Gen 10)", father: null, mother: null, spouses: ["LYBP-YZL"], children: ["L849-Y4F"], fsSourcesCount: 0, summary: "Generación 10 (1720): padre genovés de Ana Mª Francisca Copela Farona.", notes: [], timeline: [], sources: [] },
    { id: "LYBP-YZL", name: "Blasa Farona", gen: 10, branch: "romero", role: "direct", grade: "lead", lifespan: "1720 – fallecida", placesSummary: "Génova, Italia (Gen 10)", father: null, mother: null, spouses: ["LYBP-TBX"], children: ["L849-Y4F"], fsSourcesCount: 0, summary: "Generación 10 (1720): madre genovesa de Ana Mª Francisca Copela Farona.", notes: [], timeline: [], sources: [] },
    { id: "KN9P-8M4", name: "Simón García Almagro Jiménez", gen: 10, branch: "romero", role: "direct", grade: "lead", lifespan: "~1702 – fallecido", marriage: "1727 · Cortes de la Frontera, Málaga", placesSummary: "Cortes de la Frontera, Málaga (1702 · Gen 10)", father: "KNB1-WJK", mother: "K424-FSJ", spouses: ["KH2T-1M8"], children: ["L8WP-J54"], fsSourcesCount: 0, summary: "Casado en Cortes de la Frontera (Málaga) en 1727; nos abre la Generación 11 (1672).", notes: [], timeline: [], sources: [] },
    { id: "KH2T-1M8", name: "Isabel María Corrales", gen: 10, branch: "romero", role: "direct", grade: "lead", lifespan: "~1707 – fallecida", birth: "~1707 · Bornos, Cádiz", marriage: "1727 · Cortes de la Frontera, Málaga", placesSummary: "Bornos (Cádiz) → Cortes de la Frontera (Gen 10)", father: null, mother: null, spouses: ["KN9P-8M4"], children: ["L8WP-J54"], fsSourcesCount: 0, summary: "Natural de Bornos (Cádiz); esposa de Simón García Almagro Jiménez.", notes: [], timeline: [], sources: [] },
    { id: "KC8V-4TP", name: "Pedro Rodríguez", gen: 10, branch: "romero", role: "direct", grade: "lead", lifespan: "1710 – fallecido", marriage: "~1735 · Alcalá de los Gazules", placesSummary: "Alcalá de los Gazules, Cádiz (Gen 10)", father: null, mother: null, spouses: ["L6QQ-S19"], children: ["L8WP-JRC"], fsSourcesCount: 0, summary: "Generación 10 (1710): padre de Mª Josefa Rodríguez Berena.", notes: [], timeline: [], sources: [] },
    { id: "L6QQ-S19", name: "María Berena", gen: 10, branch: "romero", role: "direct", grade: "lead", lifespan: "1714 – fallecida", marriage: "~1735 · Alcalá de los Gazules", placesSummary: "Alcalá de los Gazules, Cádiz (Gen 10)", father: null, mother: null, spouses: ["KC8V-4TP"], children: ["L8WP-JRC"], fsSourcesCount: 0, summary: "Generación 10 (1714): madre de Mª Josefa Rodríguez Berena.", notes: [], timeline: [], sources: [] },

    // GEN 11 — 8× GREAT-GRANDPARENTS (1600s! Cortes de la Frontera, Málaga — lead pending 1928 literal)
    { id: "KNB1-WJK", name: "Cristóbal Almagro", gen: 11, branch: "romero", role: "direct", grade: "lead", lifespan: "1672 – fallecido", marriage: "~1697 · Cortes de la Frontera, Málaga", placesSummary: "Cortes de la Frontera, Málaga (1672 · Gen 11!)", father: null, mother: null, spouses: ["K424-FSJ"], children: ["KN9P-8M4"], fsSourcesCount: 0, summary: "Antepasado más antiguo documentado en la línea (siglo XVII, 1672, Generación 11): casado en Cortes de la Frontera hacia 1697 (pista Sucino–Lagóstena).", anecdotes: ["¡Siglo XVII alcanzado! Su matrimonio hacia 1697 en Cortes de la Frontera (Málaga) abre la 11ª generación de la historia familiar."], notes: [], timeline: [], sources: [] },
    { id: "K424-FSJ", name: "María Jiménez", gen: 11, branch: "romero", role: "direct", grade: "lead", lifespan: "1677 – fallecida", marriage: "~1697 · Cortes de la Frontera, Málaga", placesSummary: "Cortes de la Frontera, Málaga (1677 · Gen 11!)", father: null, mother: null, spouses: ["KNB1-WJK"], children: ["KN9P-8M4"], fsSourcesCount: 0, summary: "Generación 11 (1677): esposa de Cristóbal Almagro en Cortes de la Frontera, Málaga.", notes: [], timeline: [], sources: [] },
    { id: "GRFL-WD9", name: "D. Francisco Rodríguez [HOMÓNIMO 1854]", gen: 8, branch: "roncero", role: "direct", grade: "lead", lifespan: "~1770 – fallecido", placesSummary: "Jerez · ALERTA: homónimo 1854", father: null, mother: null, spouses: ["GRFL-8DY"], children: ["G2L2-MZJ"], fsSourcesCount: 1, hasAlert: true, alertSummary: "ALERTA HOMÓNIMO: procede del acta de 1854 de «D. Manuel Rodríguez» (hijo de D. Francisco, Empleado), que NO era tu antepasado «del Campo». Descartado como antepasado real por tratarse de un homónimo.", summary: "Padre del homónimo D. Manuel Rodríguez (1854); probablemente NO es tu antepasado real.", anecdotes: ["En el acta de 1854 lleva tratamiento de «Don» y oficio de «Empleado», incompatible con tu rama jornalera «del Campo»."], notes: ["Homónimo descartado tras revisar la tinta original de 1854."], timeline: [], sources: [] },
    { id: "GRFL-8DY", name: "D.ª Inés Ramírez [HOMÓNIMO 1854]", gen: 8, branch: "roncero", role: "direct", grade: "lead", lifespan: "~1770 – fallecida", placesSummary: "Jerez · ALERTA: OCR «de Perez»", father: null, mother: null, spouses: ["GRFL-WD9"], children: ["G2L2-MZJ"], fsSourcesCount: 1, hasAlert: true, alertSummary: "ALERTA HOMÓNIMO + OCR: en 1854 decía «D.ª Inés Ramírez de Jerez» (origen), pero el OCR leyó «de Perez» y creó una madre fantasma (P3CT-PH2). Además pertenece al homónimo D. Manuel Rodríguez.", summary: "Madre del homónimo D. Manuel Rodríguez (1854); ejemplo de libro de error OCR («de Jerez» → «de Perez»).", anecdotes: ["El OCR automático leyó su lugar de origen («de Jerez») como un segundo apellido («de Perez»), creando incluso un perfil fantasma en Generación 9 (P3CT-PH2)."], notes: ["Pertenece al homónimo de 1854."], timeline: [], sources: [] },
    { id: "GZ71-F6J", name: "Domingo Abalo", gen: 8, branch: "roncero", role: "direct", grade: "probable", lifespan: "~1750 – fallecido", placesSummary: "Jerez de la Frontera · 5 fuentes", father: null, mother: null, spouses: ["GZ71-XYD"], children: ["G2L2-6Z4"], fsSourcesCount: 5, summary: "Natural de Jerez de la Frontera; esposo de Sebastiana Romero García (documentado en actas de sus hijos en Jerez).", notes: ["Todas sus fuentes son actas de matrimonio o defunción de sus hijos en Jerez."], timeline: [], sources: [] },
    { id: "GZ71-XYD", name: "Sebastiana Romero García", gen: 8, branch: "roncero", role: "direct", grade: "proven", lifespan: "1751 – 24 may 1841", birth: "~1751 · Jerez de la Frontera, Cádiz", death: "24 may 1841 · Calle de la Merced nº 20, Jerez (tisis pulmonar)", placesSummary: "Jerez, C/ Merced 20 · Gen 9 PROBADA!", father: "GY6T-2KH", mother: "GY6T-KWZ", spouses: ["GZ71-F6J"], children: ["G2L2-6Z4"], fsSourcesCount: 6, summary: "Defunción civil de 1841 leída en tinta (DGS 005158455/154): PRUEBA la Generación 9 — hija de Sebastián Romero (GY6T-2KH) y Francisca García (GY6T-KWZ), ambos de Jerez, profesión Campo.", anecdotes: ["Vivió alrededor de 90 años (1751–1841) en Jerez de la Frontera, falleciendo en la Calle de la Merced nº 20 sin hacer testamento; su acta civil de 1841 es el registro primario más antiguo que nos abre la Generación 9."], notes: ["Falleció de tisis pulmonar, sin testamento, enterrada en el Cementerio general de Jerez."], timeline: [{ year: "1841", text: "Fallece el 24 may en Calle de la Merced nº 20, Jerez; padres Sebastián Romero y Francisca García (Campo).", meta: "DGS 005158455, img 154/647 · Libro 76, Núm. 302 · QLYZ-LNQK" }], sources: [{ title: "Defunción civil Jerez 24 may 1841 (Gen 9 probada)", cite: "DGS 005158455, img 154/647 · QLYZ-LNQK", url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9YTB-S9NM?view=explore&action=view&cc=2015325" }] },

    // GEN 9 — 6× GREAT-GRANDPARENTS (PROVED FROM 1841 DEATH RECORD!)
    { id: "GY6T-2KH", name: "Sebastián Romero", gen: 9, branch: "roncero", role: "direct", grade: "proven", lifespan: "~1725 – fallecido", birth: "Natural de Jerez de la Frontera, Cádiz", occupation: "Campo", placesSummary: "Jerez de la Frontera · Campo", father: null, mother: null, spouses: ["GY6T-KWZ"], children: ["GZ71-XYD"], fsSourcesCount: 1, summary: "Antepasado más antiguo probado por acta original (defunción de su hija Sebastiana Romero García, 24 may 1841, Jerez).", anecdotes: ["Confirmado como natural de Jerez y trabajador del Campo en el libro 76 de defunciones civiles de 1841."], notes: [], timeline: [{ year: "1841", text: "Nombrado como padre de Sebastiana Romero García («Sebastian Romero y Franca. Garcia, ambos de esta Ciud., Campo»).", meta: "DGS 005158455, img 154/647" }], sources: [{ title: "Defunción de su hija Sebastiana (24 may 1841)", cite: "DGS 005158455, img 154/647 · QLYZ-LNQK", url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9YTB-S9NM?view=explore&action=view&cc=2015325" }] },
    { id: "GY6T-KWZ", name: "Francisca García", gen: 9, branch: "roncero", role: "direct", grade: "proven", lifespan: "~1725 – fallecida", birth: "Natural de Jerez de la Frontera, Cádiz", placesSummary: "Jerez de la Frontera, Cádiz", father: null, mother: null, spouses: ["GY6T-2KH"], children: ["GZ71-XYD"], fsSourcesCount: 1, summary: "Antepasada más antigua probada por acta original (defunción de su hija Sebastiana Romero García, 24 may 1841, Jerez).", anecdotes: [], notes: [], timeline: [{ year: "1841", text: "Nombrada como madre de Sebastiana Romero García («ambos de esta Ciud.»).", meta: "DGS 005158455, img 154/647" }], sources: [{ title: "Defunción de su hija Sebastiana (24 may 1841)", cite: "DGS 005158455, img 154/647 · QLYZ-LNQK", url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9YTB-S9NM?view=explore&action=view&cc=2015325" }] },

    // KEY COLLATERALS DISCOVERED IN RECORDS
    {
      id: "COL-JMLB-1832", name: "José María Laá Baronil", gen: 6, branch: "roncero", role: "collateral", grade: "probable",
      lifespan: "~1832 – fallecido", birth: "~1832 · San Fernando (67 años en 1899)", occupation: "Jornalero (1899)",
      residence: "Extramuros Sur (junto a Salina Tres Amigos), San Fernando (1899)",
      placesSummary: "San Fernando · Hermano de Santiago Lá Baronil",
      father: "GWJN-MF7", mother: "GWJN-S37", spouses: [], children: [], fsSourcesCount: 1,
      summary: "Hermano mayor de Santiago Lá Baronil localizado en el Padrón de 1899 (Extramuros Sur, junto a Salina Tres Amigos); revela la grafía original «Laá» y llamó a su hijo «Antonio Laá».",
      anecdotes: ["Indexado erróneamente como «Dáá Baronil», pero en tinta se lee «José Mª Laá Baronil» (67 años, Jornalero, casado con Patrocinio Castañeda Domínguez, con su hijo viudo Antonio Laá Castañeda de 40 años)."],
      notes: ["También localizado otro hermano en los padrones de 1904 y 1907–09: Cristóbal Laa Baronil (~1848)."],
      timeline: [{ year: "1899", text: "Extramuros Sur (junto a Salina Tres Amigos), 67 años, Jornalero, con su esposa Patrocinio Castañeda (58) y su hijo Antonio Laá (40).", meta: "Padrón 1899, img 76/357 · 33S7-9RG2-R6D" }],
      sources: [{ title: "Padrón San Fernando 1899 (Extramuros Sur)", cite: "cc=2015325 · Padrón 1899, img 76/357 · 33S7-9RG2-R6D", url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RG2-R6D?cc=2015325&wc=QD7V-CJL%3A377115001%2C377115002%2C377619001&i=75" }]
    },
    {
      id: "COL-ENC-1914", name: "Encarnación Vidal Sánchez", gen: 3, branch: "vidal", role: "collateral", grade: "proven",
      lifespan: "1 abr 1914 – ?", birth: "1 abr 1914 · San Fernando, Cádiz", placesSummary: "San Fernando · Hermana de José Vidal Sánchez",
      father: "P71J-8NC", mother: "P71G-PMX", spouses: [], children: [], fsSourcesCount: 0,
      summary: "Hermana mayor de José Vidal Sánchez descubierta en el padrón de 1914 (el índice KNLW-PZC la puso mal como «Hijo»).",
      notes: ["Llamada así por su tía paterna Encarnación Vidal Terán (~1879)."],
      timeline: [{ year: "1914", text: "Nace el 1 de abril en San Fernando, Cádiz.", meta: "DGS 004988694, img 363, f. 7" }],
      sources: [{ title: "Padrón San Fernando 1914", cite: "DGS 004988694, img 363 · KNLW-PZC", url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RGQ-SS59?view=index&lang=fr" }]
    },
    {
      id: "COL-ENC-1879", name: "Encarnación Vidal Terán", gen: 4, branch: "vidal", role: "collateral", grade: "probable",
      lifespan: "~1879 – ?", birth: "~1879 · San Fernando, Cádiz", placesSummary: "San Fernando · Hermana de Juan Vidal Terán",
      father: "GWJB-MYX", mother: "P71J-V39", spouses: [], children: [], fsSourcesCount: 0,
      summary: "Tía-bisabuela descubierta en los padrones de 1885–86, 1889–90 y 1894.",
      notes: ["En 1904 ya no vivía con sus padres; probablemente se casó o mudó entre 1894 y 1904."],
      timeline: [
        { year: "1885–86", text: "Edad 5, Casa #26.", meta: "DGS 004988687/245 · KNL9-C4Q" },
        { year: "1889–90", text: "Edad 9, Casa #255.", meta: "DGS 004988688/456 · KNLS-VGH" },
        { year: "1894", text: "Edad 15, soltera, Casa #255.", meta: "DGS 004988689/398 · KNL3-N9Q" }
      ],
      sources: [{ title: "Padrones 1885–86, 1889–90 y 1894", cite: "KNL9-C4Q · KNLS-VGH · KNL3-N9Q", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRG2-939N?view=index&cc=2015325&lang=fr" }]
    },
    {
      id: "COL-FRA-1875", name: "Francisco Roncero Rodríguez", fsId: "G4HZ-KQR", gen: 4, branch: "roncero", role: "collateral", grade: "probable",
      lifespan: "14 ene 1875 – ?", birth: "14 ene 1875 · Jerez de la Frontera", occupation: "Barbero (1899) → Empleado Munl. (1904)",
      placesSummary: "Jerez → San Fernando · Hermano de Romualdo",
      father: "G4H8-HZW", mother: "LDC1-P5S", spouses: [], children: [], fsSourcesCount: 1,
      summary: "Hermano mayor de Romualdo; cabeza de familia en 1904 y casado con María Camas Flores antes de 1907–09.",
      notes: ["Censo 1907–09 (KNLH-H3L): Casería [P.º|P.ª] San Juan #208 con su esposa María Camas Flores."],
      timeline: [
        { year: "1875", text: "Nace el 14 de enero en Jerez.", meta: "Padrón 1889" },
        { year: "1899", text: "Barbero en Calle Real #1 (24 años).", meta: "DGS 004988689/824" },
        { year: "1904", text: "Empleado Municipal en Casa #21 (29 años, soltero).", meta: "DGS 004988691/524" },
        { year: "1907–09", text: "Casado con María Camas Flores, Casería [P.º|P.ª] San Juan.", meta: "DGS 004988711/210 · KNLH-H3L" }
      ],
      sources: [{ title: "Censo San Fernando 1907–09", cite: "DGS 004988711, img 210 · KNLH-H3L", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRGL-S96J?view=index&lang=fr" }]
    },
    {
      id: "COL-LUI-1876", name: "Luisa Roncero Rodríguez", fsId: "G4H8-6Z3", gen: 4, branch: "roncero", role: "collateral", grade: "probable",
      lifespan: "17 jun [?76|?77] – ?", birth: "17 jun [?76|?77] · Jerez de la Frontera", placesSummary: "Jerez → San Fernando · Madre real de Rafael (1898)",
      father: "G4H8-HZW", mother: "LDC1-P5S", spouses: [], children: ["COL-RAF-1898"], fsSourcesCount: 1,
      summary: "Hermana mayor de Romualdo; casada con Francisco Rodríguez Honorato (de Estepa, Sevilla) y madre real de Rafael y Luis.",
      notes: ["Su registro de 1899 (004988689/833) resolvió el misterio de la brecha de 16 años en la familia Roncero."],
      timeline: [
        { year: "1876–77", text: "Nace el 17 de junio en Jerez.", meta: "Padrón 1889" },
        { year: "1899", text: "Casa #6 con esposo Fran.co Rodríguez Honorato (Estepa, Jornalero) y sus hijos Rafael (2) y Luis (n. ago 1899).", meta: "DGS 004988689/833 · KNL3-17M" }
      ],
      sources: [{ title: "Padrón San Fernando 1899", cite: "DGS 004988689, img 833, #6 · KNL3-17M", url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RG2-TS3?view=index&cc=2015325&lang=fr" }]
    },
    {
      id: "COL-RAF-1898", name: "Rafael Rodríguez Roncero", fsId: "G4H8-MCZ", gen: 3, branch: "roncero", role: "collateral", grade: "proven",
      lifespan: "~1897–1898 – ?", birth: "~1897–98 · San Fernando, Cádiz", placesSummary: "San Fernando · Nieto de Francisco y Concepción",
      father: null, mother: "COL-LUI-1876", spouses: [], children: [], fsSourcesCount: 2,
      summary: "¡Misterio resuelto! Estaba mal colgado como hijo de Francisco y Concepción: es hijo de Luisa Roncero Rodríguez y Francisco Rodríguez Honorato.",
      anecdotes: [
        "Su apellido «Rodríguez Roncero» (con Roncero en segundo lugar) dio la primera pista de que era nieto y no hijo; el padrón de 1899 (Casa #6) lo confirmó junto a sus padres y su hermano recién nacido Luis."
      ],
      notes: ["Vivió con su abuela materna viuda Concepción en 1904 (edad 6) y ~1909–12 (edad 10)."],
      timeline: [
        { year: "1899", text: "Edad 2 con sus padres Francisco Rodríguez Honorato y Luisa Roncero Rodríguez.", meta: "DGS 004988689/833 · KNL3-179" },
        { year: "1904", text: "Edad 6 en casa de su abuela Concepción (Casa #21).", meta: "DGS 004988691/524 · KNL7-CWZ" },
        { year: "~1909–12", text: "Edad 10 en casa de su abuela Concepción (Casa #2).", meta: "DGS 004988693/334" }
      ],
      sources: [{ title: "Padrón San Fernando 1899", cite: "DGS 004988689, img 833 · KNL3-179", url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RG2-TS3?view=index&cc=2015325&lang=fr" }]
    },
    {
      id: "COL-CON-1882", name: "Concepción Roncero Rodríguez", fsId: "G4HZ-JWF", gen: 4, branch: "roncero", role: "collateral", grade: "probable",
      lifespan: "16 jun 1882 – ?", birth: "16 jun 1882 · Jerez de la Frontera", placesSummary: "Jerez → San Fernando · Hermana de Romualdo",
      father: "G4H8-HZW", mother: "LDC1-P5S", spouses: [], children: [], fsSourcesCount: 0,
      summary: "Hermana menor de Romualdo; alfabetizada en 1899 (17 años, Calle Real #1).",
      notes: [], timeline: [
        { year: "1889", text: "Edad 7, Jerez.", meta: "DGS 004988687/757" },
        { year: "1899", text: "Edad 17, Calle Real #1, «Si».", meta: "DGS 004988689/824" }
      ], sources: []
    },
    {
      id: "COL-ISA-1860", name: "Isabel Terán Estudillo", fsId: "G6KZ-Z75", gen: 5, branch: "vidal", role: "collateral", grade: "proven",
      lifespan: "~1860 – fallecida", birth: "~1860 · Medina Sidonia, Cádiz", placesSummary: "Medina Sidonia → San Fernando (C/ Alcedo #1)",
      father: null, mother: null, spouses: [], children: [], fsSourcesCount: 0,
      summary: "Hermana de Ana Terán Estudillo (probado por vivir a 4 portales en Calle Alcedo, 1907–09). Casada con Juan Vera Moreno; hijo José Vera Terán (1890–1938).",
      notes: ["Natural de Medina Sidonia; hermana de Ana y Antonio Terán Estudillo."],
      timeline: [{ year: "1907–09", text: "Calle Alcedo #1 con su esposo Juan Vera Moreno y su hijo José Vera Terán.", meta: "DGS 004988711/162" }],
      sources: [{ title: "Padrón San Fernando 1907–09", cite: "DGS 004988711, img 162, Alcedo #1", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRGL-SS7D?view=index&lang=fr" }]
    },
    {
      id: "COL-JUA-1851", name: "Juana Mª Encarnación Vidal Benzo", fsId: "GWJB-SCX", gen: 5, branch: "vidal", role: "collateral", grade: "probable",
      lifespan: "1851 – 15 mar 1885", birth: "1851 · San Fernando, Cádiz", death: "15 mar 1885 · Hospital Central de la Sangre, Sevilla",
      placesSummary: "San Fernando → Sevilla", father: "GWJB-MRP", mother: "GWJY-BJ4", spouses: [], children: [], fsSourcesCount: 0,
      summary: "Hermana de Ramón Francisco Vidal Benzo; esposa de Ramón Aparicio. Murió de [?Cáncer Uterino] y fue enterrada en el Cementerio de San Fernando (Sevilla).",
      anecdotes: [
        "La imagen manuscrita original reveló su defunción en el Hospital Central de la Sangre de Sevilla (15 mar 1885) y que «Pedrera» pertenecía al asiento siguiente."
      ],
      notes: ["Falleció en el Hospital Central de la Sangre de Sevilla el 15 de marzo de 1885."],
      timeline: [{ year: "1885", text: "Fallece el 15 mar en Sevilla (34 años, esposa de Ramón Aparicio, hija de Juan y Margarita).", meta: "DGS 008214803, img 151/209" }],
      sources: [{ title: "Defunción hospitalaria Sevilla 1885", cite: "DGS 008214803, img 151/209 · XS31-ZTPN", url: "https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSGC-D96Y?view=index&cc=1784529&lang=fr&groupId=M98D-K3P" }]
    },
    {
      id: "COL-FVS-1835", name: "Francisco Vidal Soler", fsId: "GWJB-998", gen: 6, branch: "vidal", role: "collateral", grade: "lead",
      lifespan: "12 ene 1835 – fallecido", birth: "12 ene 1835 · San Fernando, Cádiz", placesSummary: "San Fernando · Hermano menor de Juan Vidal Soler",
      father: "GWJY-BH3", mother: "GWJB-9MH", spouses: ["GWJY-BJ4"], children: ["COL-FVB-1865"], fsSourcesCount: 0,
      summary: "15 años menor que su cuñada Margarita Benzo García; listado como pareja en una 2ª unión sin fuentes (añadida por Antonio Vidal en 2020).",
      notes: ["Mensaje enviado a Antonio Vidal el 1 ene 2027 pidiendo partida de 1851–1865."],
      timeline: [{ year: "1835", text: "Nace el 12 de enero en San Fernando.", meta: "Referencia histórica" }],
      sources: []
    },
    {
      id: "COL-FVB-1865", name: "Francisco Vidal Benzo", fsId: "GWJB-M8P", gen: 5, branch: "vidal", role: "collateral", grade: "lead",
      lifespan: "16 abr 1865 – fallecido", birth: "16 abr 1865 · San Fernando, Cádiz", placesSummary: "San Fernando · Hijo atribuido a GWJB-998 y Margarita",
      father: "COL-FVS-1835", mother: "GWJY-BJ4", spouses: [], children: [], fsSourcesCount: 0,
      summary: "Nacido 14 años después de morir Juan Vidal Soler (1851). Sin fuentes aún; pendiente de verificar.",
      notes: ["Margarita tendría ~45 años y Francisco ~30 (posible biológicamente)."],
      timeline: [{ year: "1865", text: "Nacimiento registrado en San Fernando.", meta: "Sin acta directa aún" }],
      sources: []
    },
    {
      id: "COL-ISA-MUN", name: "Isabel Muñoz", gen: 3, branch: "munoz", role: "collateral", grade: "probable",
      lifespan: "~1916–1921 – ?", birth: "~1916–1921 · Chiclana de la Frontera, Cádiz (3 años en 1919–24)", placesSummary: "Chiclana → San Fernando · Hermana mayor de Manuela Muñoz Ramos",
      father: "ORAL-MM", mother: "ORAL-LR", spouses: [], children: [], fsSourcesCount: 0,
      summary: "Hermana mayor de Manuela Muñoz Ramos confirmada por la familia y localizada con 3 años en Calle Constitución nº 302 (1919–24).",
      anecdotes: ["Su presencia en el padrón de 1919–1924 junto al oficio de Barbero permitió identificar sin duda el hogar de Manuel/Pascual Muñoz y Leonor Ramos."],
      notes: [], timeline: [{ year: "1919–24", text: "Edad 3, nacida en Chiclana, en Calle Constitución #302.", meta: "DGS 004988705/83 · KNL4-26L" }],
      sources: [{ title: "Padrón San Fernando 1919–24", cite: "DGS 004988705, img 83 · KNL4-26L", url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RG1-CW8?view=explore&action=view&lang=en&groupId=TH-1951-23187-19691-36" }]
    },
    {
      id: "COL-LUI-1899", name: "Luis Rodríguez Roncero", gen: 3, branch: "roncero", role: "collateral", grade: "proven",
      lifespan: "[5|?8] ago 1899 – ?", birth: "[5|?8] ago 1899 · San Fernando, Cádiz", placesSummary: "San Fernando · Hermano de Rafael Rodríguez Roncero",
      father: null, mother: "COL-LUI-1876", spouses: [], children: [], fsSourcesCount: 0,
      summary: "Recién nacido en el padrón de 1899 (Casa #6), hijo de Luisa Roncero Rodríguez y Francisco Rodríguez Honorato.",
      notes: [], timeline: [{ year: "1899", text: "Nace en agosto de 1899 en San Fernando.", meta: "DGS 004988689/833 · KNL3-17S" }],
      sources: [{ title: "Padrón San Fernando 1899", cite: "DGS 004988689, img 833 · KNL3-17S", url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RG2-TS3?view=index&cc=2015325&lang=fr" }]
    },
    {
      id: "COL-MRL-1885", name: "Manuel Rodríguez Lá", fsId: "P71P-795", gen: 4, branch: "roncero", role: "collateral", grade: "probable",
      lifespan: "~1885 – ?", birth: "~1885 · San Fernando, Cádiz (2 meses en 1885–86)", placesSummary: "San Fernando · Hermano de Rosario Rodríguez Lá",
      father: "P71G-YT3", mother: "P71P-44D", spouses: [], children: [], fsSourcesCount: 1,
      summary: "Hermano mayor de Rosario Rodríguez Lá; aparece con 2 meses en 1885–86 (Casa #3 y 4) y en 1894 (Casa #9).",
      notes: [], timeline: [{ year: "1885–86", text: "2 meses, Casa #3 y 4 con sus padres y abuelos maternos.", meta: "DGS 004988687/489" }],
      sources: [{ title: "Padrón San Fernando 1885–86", cite: "DGS 004988687, img 489", url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RLT-6YY?view=explore&cc=2015325" }]
    },
    {
      id: "COL-GRL-1887", name: "Gerónima Rodríguez Lá", fsId: "P71G-4JB", gen: 4, branch: "roncero", role: "collateral", grade: "lead",
      lifespan: "1887 – ?", birth: "1887 · San Fernando, Cádiz", placesSummary: "San Fernando · Hermana de Rosario Rodríguez Lá",
      father: "P71G-YT3", mother: "P71P-44D", spouses: [], children: [], fsSourcesCount: 0,
      summary: "Hermana de Rosario Rodríguez Lá; recibió el nombre de su abuela materna Gerónima Brenes Barea.",
      notes: [], timeline: [{ year: "1887", text: "Nace en San Fernando.", meta: "Referencia histórica" }], sources: []
    },
    {
      id: "COL-ANT-1862", name: "Antonio Terán Estudillo", fsId: "GKFV-37P", gen: 5, branch: "vidal", role: "collateral", grade: "probable",
      lifespan: "~1860–1862 – fallecido", birth: "~1860–1862 · Medina Sidonia, Cádiz (54 años en 1914–19)", occupation: "Jornalero (1914–19)",
      residence: "Casa #8, San Fernando (9 años res. en 1914–19 → llegó ~1905–10)",
      placesSummary: "Medina Sidonia → San Fernando · Hermano de Ana e Isabel Terán Estudillo",
      father: null, mother: null, spouses: [], children: [], fsSourcesCount: 1,
      summary: "Hermano de Ana e Isabel Terán Estudillo verificado en tinta en el Padrón de San Fernando 1914–1919 (Casa nº 8), casado con María Román Pérez (Medina) y padre de Diego (18) e Isabel Terán Román (17).",
      anecdotes: ["Al igual que sus hermanas Ana e Isabel, emigró desde Medina Sidonia a San Fernando (hacia 1905–1910) con su esposa María Román Pérez y sus dos hijos nacidos en Medina."],
      notes: [], timeline: [{ year: "1914–19", text: "Casa #8, 54 años, Medina, Jornalero, 9 años en San Fernando, con María Román Pérez (46) y sus hijos Diego (18) e Isabel (17).", meta: "DGS 004988694, img 344/1050 · KNLW-GL8 (leído en tinta)" }],
      sources: [{ title: "Padrón San Fernando 1914–19 (Casa #8)", cite: "DGS 004988694, img 344/1050 · 33S7-9RGQ-SS2X", url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RGQ-SS2X?view=index&personArk=%2Fark%3A%2F61903%2F1%3A1%3AKNLW-GL8" }]
    },
    {
      id: "COL-MJV-1846", name: "Miguel José Vidal Benzo", fsId: "GWJB-SHP", gen: 5, branch: "vidal", role: "collateral", grade: "proven",
      lifespan: "baut. 7 jun 1846 – ?", birth: "Jun 1846 · San Fernando, Cádiz", placesSummary: "San Fernando · Hermano mayor de Ramón Vidal Benzo",
      father: "GWJB-MRP", mother: "GWJY-BJ4", spouses: [], children: [], fsSourcesCount: 1,
      summary: "Primogénito de Juan Vidal Soler y Margarita Benzo García; su bautismo de 1846 confirmó que su abuelo Francisco Vidal era Calafate en el Arsenal de la Carraca.",
      notes: [], timeline: [{ year: "1846", text: "Bautizado el 7 de junio en San Fernando.", meta: "DGS 004988696, imgs 244–245" }],
      sources: [{ title: "Bautismo 7 jun 1846", cite: "DGS 004988696, imgs 244–245 · 33S7-9RG2-928B", url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RG2-928B?view=fullText&keywords=Francisco+Vidal%2CSoler%2CSan+Fernando%2CC%C3%A1diz&searchForm=advanced&lang=en" }]
    },
    {
      id: "COL-FAV-1849", name: "Francisco de Asís Vidal Benzo", fsId: "GWJY-B4F", gen: 5, branch: "vidal", role: "collateral", grade: "proven",
      lifespan: "nov 1849 – ?", birth: "Nov 1849 · San Fernando, Cádiz", placesSummary: "San Fernando · Hermano de Ramón Vidal Benzo",
      father: "GWJB-MRP", mother: "GWJY-BJ4", spouses: [], children: [], fsSourcesCount: 1,
      summary: "Hermano de Ramón Vidal Benzo; su bautismo de nov 1849 (Parroquia Castrense) resolvió el nombre exacto de su abuela materna María de la Encarnación García.",
      notes: [], timeline: [{ year: "1849", text: "Bautizado en noviembre de 1849 en la Parroquia Castrense.", meta: "DGS 004988697, img 689" }],
      sources: [{ title: "Bautismo nov 1849", cite: "DGS 004988697, img 689 · 33SQ-GRGM-9GL4", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRGM-9GL4?view=fullText&keywords=Francisco+Vidal%2CSoler%2CSan+Fernando%2CC%C3%A1diz&searchForm=advanced&lang=en&groupId=M94X-QQP" }]
    },
    {
      id: "COL-SLB-H1", name: "Santiago Lá / Laa Brenes", gen: 5, branch: "roncero", role: "collateral", grade: "probable",
      lifespan: "~1870 – ?", birth: "~1870 · San Fernando, Cádiz (15 años en 1885–86)", placesSummary: "San Fernando · Hermano de María Lá Brenes",
      father: "SF-SLB", mother: "SF-GBB", spouses: [], children: [], fsSourcesCount: 0,
      summary: "Hermano de María Lá Brenes; en 1907–1909 (KNLH-975) seguía viviendo junto a su cuñado Francisco Rodríguez Fernández.",
      notes: [], timeline: [{ year: "1885–86", text: "Edad 15, Casa #3 y 4 con sus padres y su hermana María.", meta: "DGS 004988687, img 488" }],
      sources: [{ title: "Padrón San Fernando 1885–86", cite: "DGS 004988687, img 488", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRLT-XQF?view=explore&cc=2015325" }]
    },
    {
      id: "COL-LLB-H2", name: "Leonor Lá Brenes", gen: 5, branch: "roncero", role: "collateral", grade: "probable",
      lifespan: "~1867 – ?", birth: "~1867 · San Fernando, Cádiz (18 años en 1885–86)", placesSummary: "San Fernando · Hermana de María Lá Brenes",
      father: "SF-SLB", mother: "SF-GBB", spouses: [], children: [], fsSourcesCount: 0,
      summary: "Hermana de María Lá Brenes (junto a Ángel, Rosario, José y Luisa en el padrón de 1885–86).",
      notes: [], timeline: [{ year: "1885–86", text: "Edad 18, soltera, Casa #3 y 4.", meta: "DGS 004988687, img 488" }],
      sources: [{ title: "Padrón San Fernando 1885–86", cite: "DGS 004988687, img 488", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRLT-XQF?view=explore&cc=2015325" }]
    },
    {
      id: "COL-MCV-1832", name: "Mª Cristina Vidal Soler", fsId: "GWJB-3M2", gen: 6, branch: "vidal", role: "collateral", grade: "proven",
      lifespan: "1832 – fallecida", birth: "1832 · San Fernando, Cádiz", marriage: "22 may 1852 · San Fernando (con Valentín Carrillo)", placesSummary: "San Fernando · Hermana de Juan Vidal Soler",
      father: "GWJY-BH3", mother: "GWJB-9MH", spouses: [], children: [], fsSourcesCount: 0,
      summary: "Hermana de Juan Vidal Soler; su acta de matrimonio de 1852 confirmó que su padre Francisco Vidal era «Albañil, natural de la Villa y Corte de Madrid».",
      notes: [], timeline: [{ year: "1852", text: "Se casa el 22 may con Valentín Carrillo en San Fernando.", meta: "DGS 004988697, img 798/935" }],
      sources: [{ title: "Matrimonio 22 may 1852", cite: "DGS 004988697, img 798/935 · 33SQ-GRGM-9G4M", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRGM-9G4M" }]
    },
    {
      id: "COL-FPG-1814", name: "Francisca Pastoriza Guisado", fsId: "LYJ7-MZW", gen: 6, branch: "roncero", role: "collateral", grade: "proven",
      lifespan: "1814 – 12 nov 1852", birth: "1814 · Jerez de la Frontera", death: "12 nov 1852 · Jerez de la Frontera", placesSummary: "Jerez · Hermana de Benita Pastoriza Guisado",
      father: "LDQ1-CH7", mother: "LDQ1-CCK", spouses: [], children: [], fsSourcesCount: 2,
      summary: "Hermana mayor de Benita; su defunción civil de 1852 probó que Domingo Pastoriza ya había fallecido antes de nov 1852 y que ambos padres eran de Jerez.",
      notes: [], timeline: [{ year: "1852", text: "Fallece el 12 de noviembre en Jerez.", meta: "DGS 005158466, img 604/667" }],
      sources: [{ title: "Defunción 12 nov 1852", cite: "DGS 005158466, img 604/667 · QLYZ-872R", url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GYYM-9PNS?view=explore&action=view&cc=2015325" }]
    },
    {
      id: "COL-JRA-1808", name: "Juan Rodríguez de Avalo", fsId: "GZVC-663", gen: 6, branch: "roncero", role: "collateral", grade: "proven",
      lifespan: "~1808 – 1860", birth: "~1808 · Jerez de la Frontera", death: "1860 · Jerez de la Frontera (52 años)", placesSummary: "Jerez · Hermano de Domingo Rodríguez Abalos",
      father: "G2L2-MZJ", mother: "G2L2-6Z4", spouses: [], children: [], fsSourcesCount: 3,
      summary: "Hermano mayor de Domingo Rodríguez Abalos; su defunción de 1860 (52 años) demostró que su madre Mariana Ábalos no pudo nacer en 1796.",
      notes: [], timeline: [{ year: "1860", text: "Fallece en Jerez con 52 años.", meta: "DGS 005158773, img 619" }],
      sources: [{ title: "Defunción Jerez 1860", cite: "DGS 005158773, img 619" }]
    },
    {
      id: "COL-MVD-1814", name: "Manuel Vidal", gen: 7, branch: "vidal", role: "collateral", grade: "lead",
      lifespan: "Vivo en sep 1814", placesSummary: "Madrid / San Fernando · Hermano en Poder 1814",
      father: "LEAD-AV-1814", mother: null, spouses: [], children: [], fsSourcesCount: 0,
      summary: "Hermano y coheredero de Francisco Vidal en el Poder especial del 2 de septiembre de 1814 (hijos del difunto D. Antonio Vidal).",
      anecdotes: ["Apoderado por su hermano Francisco en 1814 para cobrar los 500 pesos fuertes del legado sobre la casa de la Calle de la Cruz Verde en Madrid."],
      notes: ["Descartado homónimo «Don Manuel Vidal, Presbítero» (1849): su padre Don Antonio Vidal murió en 1849 (esposo de Doña Manuela Toscano), 35 años después que nuestro D. Antonio Vidal.", "Grado «Pista» (lead) hasta confirmar que el Francisco de 1814 es el mismo que el esposo de Josefa Soler."],
      timeline: [{ year: "1814", text: "Recibe poder especial de su hermano Francisco Vidal en San Fernando.", meta: "DGS 005413929, imgs 884–887" }],
      sources: [{ title: "Poder especial 2 sep 1814", cite: "DGS 005413929, imgs 884–887 · 3QS7-89MF-WFDN", url: "https://www.familysearch.org/ark:/61903/3:1:3QS7-89MF-WFDN?view=fullText&keywords=Francisco%20Vidal%2CMadrid&searchForm=advanced&lang=en" }]
    },
    {
      id: "COL-JBV-1782", name: "José Benzo Vázquez", fsId: "G154-LBN", gen: 7, branch: "vidal", role: "collateral", grade: "lead",
      lifespan: "1782 – fallecido", birth: "1782 · Sanlúcar de Barrameda", placesSummary: "Sanlúcar de Barrameda · Hermano de Nicolás Benzo",
      father: "G15H-9C6", mother: "G154-4QR", spouses: [], children: [], fsSourcesCount: 0,
      summary: "Hermano de Nicolás Benzo Vázquez natural de Sanlúcar de Barrameda.",
      notes: [], timeline: [{ year: "1782", text: "Nace en Sanlúcar de Barrameda.", meta: "Referencia histórica" }], sources: []
    },
    // MARGARITA BENZO GARCÍA'S 8 SIBLINGS (GEN 6 EXTENDED)
    { id: "COL-JMB-1803", name: "José María Benzo García", fsId: "GWJY-BXH", gen: 6, branch: "vidal", role: "collateral", grade: "proven", lifespan: "1803 – 1849", placesSummary: "San Fernando · Hermano mayor de Margarita Benzo", father: "GQTR-62T", mother: "GQTR-8XL", spouses: [], children: [], fsSourcesCount: 1, summary: "Primogénito de Nicolás Benzo y Encarnación García; firmó de su puño y letra la defunción de su madre el 7 sep 1841 (DGS 004988695/223).", anecdotes: ["Firmó como declarante la partida de defunción de su madre en la Calle de Vidal nº 19 (7 sep 1841)."], notes: [], timeline: [], sources: [] },
    { id: "COL-ABG-1807", name: "Andrés Benzo García", fsId: "GQTR-WV9", gen: 6, branch: "vidal", role: "collateral", grade: "lead", lifespan: "1807 – fallecido", placesSummary: "San Fernando · Hermano de Margarita Benzo", father: "GQTR-62T", mother: "GQTR-8XL", spouses: [], children: [], fsSourcesCount: 0, summary: "Hermano de Margarita Benzo García.", notes: [], timeline: [], sources: [] },
    { id: "COL-RBG-1808", name: "Ramona Benzo García", fsId: "GWJY-1KW", gen: 6, branch: "vidal", role: "collateral", grade: "lead", lifespan: "1808 – fallecida", placesSummary: "San Fernando · Hermana de Margarita Benzo", father: "GQTR-62T", mother: "GQTR-8XL", spouses: [], children: [], fsSourcesCount: 0, summary: "Hermana de Margarita Benzo García.", notes: [], timeline: [], sources: [] },
    { id: "COL-DBG-1811", name: "Mª Dolores Benzo García", fsId: "GWJY-Y3C", gen: 6, branch: "vidal", role: "collateral", grade: "lead", lifespan: "1811 – 1836", placesSummary: "San Fernando · Hermana de Margarita Benzo", father: "GQTR-62T", mother: "GQTR-8XL", spouses: [], children: [], fsSourcesCount: 0, summary: "Hermana de Margarita Benzo García.", notes: [], timeline: [], sources: [] },
    { id: "COL-ANG-1811", name: "Mª Ángeles Benzo García", fsId: "GWJY-YMY", gen: 6, branch: "vidal", role: "collateral", grade: "lead", lifespan: "1811 – 1853", placesSummary: "San Fernando · Hermana de Margarita Benzo", father: "GQTR-62T", mother: "GQTR-8XL", spouses: [], children: [], fsSourcesCount: 0, summary: "Hermana de Margarita Benzo García.", notes: [], timeline: [], sources: [] },
    { id: "COL-LCB-1811", name: "Luis Cándido José Ramón Benzo García", fsId: "GWJY-YGK", gen: 6, branch: "vidal", role: "collateral", grade: "lead", lifespan: "1811 – 1869", placesSummary: "San Fernando · Hermano de Margarita Benzo", father: "GQTR-62T", mother: "GQTR-8XL", spouses: [], children: [], fsSourcesCount: 0, summary: "Hermano de Margarita Benzo García.", notes: [], timeline: [], sources: [] },
    { id: "COL-JDB-1815", name: "Juana de Dios Benzo García", fsId: "GWJB-9Q4", gen: 6, branch: "vidal", role: "collateral", grade: "lead", lifespan: "1815 – 1870", placesSummary: "San Fernando · Hermana de Margarita Benzo", father: "GQTR-62T", mother: "GQTR-8XL", spouses: [], children: [], fsSourcesCount: 0, summary: "Hermana de Margarita Benzo García.", notes: [], timeline: [], sources: [] },
    { id: "COL-MBG-1820", name: "María Benzo García", fsId: "GWJY-YS2", gen: 6, branch: "vidal", role: "collateral", grade: "lead", lifespan: "1820 – fallecida", placesSummary: "San Fernando · Hermana de Margarita Benzo", father: "GQTR-62T", mother: "GQTR-8XL", spouses: [], children: [], fsSourcesCount: 0, summary: "Hermana de Margarita Benzo García.", notes: [], timeline: [], sources: [] },
    // RAFAEL ROMERO BERNAL'S 7 SIBLINGS (PAGO DEL PEDROSO 1894 + CASA #178 1904)
    { id: "COL-JOS-1876", name: "José Romero Bernal", gen: 4, branch: "romero", role: "collateral", grade: "lead", lifespan: "~1876 – ?", placesSummary: "San Fernando · Hermano mayor de Rafael Romero Bernal", father: "LEAD-PRM", mother: "LEAD-MBM", spouses: [], children: [], fsSourcesCount: 1, summary: "Primogénito de Pedro Romero y María Bernal (18 años en el padrón de 1894, Pago del Pedroso; ya independizado en 1904).", notes: [], timeline: [], sources: [] },
    { id: "COL-JRB-1879", name: "Joaquín Romero Bernal", gen: 4, branch: "romero", role: "collateral", grade: "lead", lifespan: "24 dic 1879 – ?", occupation: "Soldado (1904)", placesSummary: "San Fernando · Hermano de Rafael Romero Bernal", father: "LEAD-PRM", mother: "LEAD-MBM", spouses: [], children: [], fsSourcesCount: 1, summary: "Hermano mayor de Rafael Romero Bernal (24 años, Soldado, Casa #178 en 1904).", notes: [], timeline: [], sources: [] },
    { id: "COL-MRB-1883", name: "Manuel Romero Bernal", gen: 4, branch: "romero", role: "collateral", grade: "lead", lifespan: "May 1883 – ?", occupation: "Jornalero (1904)", placesSummary: "San Fernando · Hermano de Rafael Romero Bernal", father: "LEAD-PRM", mother: "LEAD-MBM", spouses: [], children: [], fsSourcesCount: 1, summary: "Hermano de Rafael Romero Bernal (21 años en 1904).", notes: [], timeline: [], sources: [] },
    { id: "COL-IRB-1885", name: "Ignacio Romero Bernal", gen: 4, branch: "romero", role: "collateral", grade: "lead", lifespan: "Feb 1885 – ?", occupation: "Jornalero (1904)", placesSummary: "San Fernando · Hermano de Rafael Romero Bernal", father: "LEAD-PRM", mother: "LEAD-MBM", spouses: [], children: [], fsSourcesCount: 1, summary: "Hermano de Rafael Romero Bernal (19 años en 1904).", notes: [], timeline: [], sources: [] },
    { id: "COL-ARB-1889", name: "Antonia Romero Bernal", gen: 4, branch: "romero", role: "collateral", grade: "lead", lifespan: "Ene 1889 – ?", placesSummary: "San Fernando · Hermana de Rafael Romero Bernal", father: "LEAD-PRM", mother: "LEAD-MBM", spouses: [], children: [], fsSourcesCount: 1, summary: "Hermana de Rafael Romero Bernal (15 años en 1904).", notes: [], timeline: [], sources: [] },
    { id: "COL-PRB-1891", name: "Pedro Romero Bernal", gen: 4, branch: "romero", role: "collateral", grade: "lead", lifespan: "Jun 1891 – ?", occupation: "Jornalero (1904)", placesSummary: "San Fernando · Hermano de Rafael Romero Bernal", father: "LEAD-PRM", mother: "LEAD-MBM", spouses: [], children: [], fsSourcesCount: 1, summary: "Hermano de Rafael Romero Bernal (13 años en 1904).", notes: [], timeline: [], sources: [] },
    { id: "COL-ANR-1895", name: "Antonio Romero Bernal", gen: 4, branch: "romero", role: "collateral", grade: "lead", lifespan: "Feb 1895 – ?", occupation: "Jornalero (1904)", placesSummary: "San Fernando · Hermano de Rafael Romero Bernal", father: "LEAD-PRM", mother: "LEAD-MBM", spouses: [], children: [], fsSourcesCount: 1, summary: "Hermano de Rafael Romero Bernal (9 años en 1904).", notes: [], timeline: [], sources: [] }
  ],

  // Pedigree slot map (strict binary tree coordinates for Gen 1..8)
  pedigree: [
    ["GEN1-ROOT"],
    ["GEN2-PAT", "GEN2-MAT"],
    ["P7BH-R2R", "P7BC-QXQ", "P7BH-FRK", "P7BH-Q5W"],
    ["P71J-8NC", "P71G-PMX", null, null, "P71J-YBZ", "P71J-LH5", null, null],
    ["GWJB-MYX", "P71J-V39", null, null, null, null, null, null, "G4H8-HZW", "LDC1-P5S", "P71G-YT3", "P71P-44D", null, null, null, null],
    ["GWJB-MRP", "GWJY-BJ4", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, "LDQ1-HTJ", "LDQ1-CQT", null, null, "SF-SLB", "SF-GBB", null, null, null, null, null, null, null, null],
    ["GWJY-BH3", "GWJB-9MH", "GQTR-62T", "GQTR-8XL", "G2L2-MZJ", "G2L2-6Z4", "LDQ1-CH7", "LDQ1-CCK"],
    ["G15H-9C6", "G154-4QR", "GWJY-51Y", "GWJY-TJW", "GRFL-WD9", "GRFL-8DY", "GZ71-F6J", "GZ71-XYD"]
  ],

  redFlags: [
    {
      title: "Rafael (1898, G4H8-MCZ) mal colgado como hijo",
      status: "resolved",
      statusLabel: "Resuelto",
      detail: "El padrón manuscrito de 1899 (DGS 004988689, img 833, Casa #6) prueba que es «Rafael Rodríguez Roncero», hijo de Luisa Roncero Rodríguez (G4H8-6Z3) y Francisco Rodríguez Honorato (Estepa, Sevilla), con un hermano Luis nacido en agosto de 1899. En 1904 y ~1909–12 simplemente vivía con su abuela materna."
    },
    {
      title: "Dos Romualdo Roncero (1881 P71J-YBZ vs 1900 G4HZ-B2J)",
      status: "probable",
      statusLabel: "Casi resuelto",
      detail: "G4HZ-B2J mezcla el padrón de 1889 (en tinta 22 mayo 1881, pero el índice puso año «1800»!) y el «4» de 1904. En ~1909–12 (img 334) y 1914–19 (img 157) NO existe ningún niño de 10–12 años: solo un Romualdo adulto/jornalero (21 y 25 años). Falta el acta de 1921 o su boda antes de fusionar."
    },
    {
      title: "Matrimonio de 1867–68 en San Fernando (659V-95GY)",
      status: "resolved",
      statusLabel: "Descartado",
      detail: "El índice automático lo etiquetó como «nacimiento» y quitó los nombres. La tinta (DGS 004988675/512) muestra un matrimonio de María Roncero (hija de Donato Roncero, de Badajoz, y María Blandino) — otra familia sin relación con Francisco Roncero Ortega (Los Barrios)."
    },
    {
      title: "Ana vs Carmen Sánchez Estudillo (P71G-PMX, 1914)",
      status: "resolved",
      statusLabel: "Resuelto",
      detail: "La familia confirma que era Carmen Sánchez Estudillo — tal como escribió el padrón de 1914 (004988694/363, 25 años, b. 1889). Queda confirmado su nombre real como Carmen Sánchez Estudillo."
    },
    {
      title: "2ª unión con el cuñado (Margarita Benzo × GWJB-998 · 16 abr 1865)",
      status: "lead",
      statusLabel: "Por confirmar",
      detail: "Francisco Vidal Soler (1835) figura con Margarita Benzo García (~1826, edad 20 en 1846) y un hijo Francisco Vidal Benzo nacido exactamente el 16 de abril de 1865 (GWJB-M8P, Sin acta directa aún). Ahora que tenemos la fecha exacta, es comprobable directamente en DGS 004988699."
    },
    {
      title: "CONFLICTO CRÍTICO (15 may 1843): D. Nicolás Benzo — Sanlúcar vs Savona (Italia)",
      status: "alert",
      statusLabel: "Crítico",
      detail: "La defunción original de D. Nicolás Benzo (15 may 1843, DGS 004988695/339, Calle de Vidal nº 19, firmada por su hijo Luís Benzo) nombra como padres a «D. Antonio Benzo de Sanlúcar [Tintorero|Pintorero] y D.ª Dolores Sánchez de Sanlúcar», en contraste con la hipótesis tradicional que lo vinculaba a Savona (Italia). Sanlúcar tiene 0 libros parroquiales del s. XVIII en archivo."
    },
    {
      title: "HOMÓNIMO DESCARTADO (1849): Don Antonio Vidal (Oficial 1º de la Armada)",
      status: "resolved",
      statusLabel: "Descartado",
      detail: "El protocolo de Cádiz del 29 may 1849 (paga de Tocas de su viuda Doña Manuela Toscano, 3Q9M-CS88-J7HH) probó que Don Antonio Vidal (padre de Don Manuel Vidal, Presbítero) murió en 1849 — 35 años después que nuestro D. Antonio Vidal del Poder especial del 2 sep 1814 (Calle de la Cruz Verde, Madrid)."
    },
    {
      title: "HOMÓNIMO DESCARTADO (1914): José Sánchez Ponce vs Antonio Sánchez Cantos",
      status: "resolved",
      statusLabel: "Descartado",
      detail: "En el padrón de 1914–1919 (004988694/313) la hija Carmen de José Sánchez Ponce tenía 14 años y era soltera, descartándolo como padre de tu bisabuela. El nuevo candidato fuerte (~1890) es Antonio Sánchez Cantos (Zapatero) × María Estudillo Huertas (LTRB-YH8), que abre hasta Gen 9 (Bebelagua)."
    },
    {
      title: "HOMÓNIMO MAYOR: D. Manuel Rodríguez (1854) y fantasma «de Perez»",
      status: "alert",
      statusLabel: "Crítico",
      detail: "El acta de 1854 (004458408/647) es de «D. Manuel Rodriguez» (DON, viudo, 63, Calle Bizcocheros, hijo de D. Fran.co Empleado y D.ª Ines Ramirez DE JEREZ). El OCR leyó «de Jerez» como «de Perez», creando la madre fantasma P3CT-PH2 en Gen 9. Tu antepasado real en 1846/1853/1860 era «del Campo» y esposo de Mariana Avalos."
    },
    {
      title: "Raíces italianas en Liguria: Lagóstena (Campomorone) y Añino (Sestri Ponente)",
      status: "probable",
      statusLabel: "Protocolos",
      detail: "Mientras el origen en Savona de los Benzo entró en conflicto con el acta de 1843, los protocolos notariales de Cádiz y actas originales de San Fernando sí prueban cuatro linajes genoveses en la rama materna: Antonio Añino (Testamento de 1791), Francisco Lagóstena (Gallaneto, 1843 y 1869), Lorenzo Marín (Sanvianzo, 1843) y José Vila (San Giorgio di Bavari, ~1844 y 1850)."
    },
    {
      title: "Discrepancia 1846 vs 1848: abuela materna de Ramón Vidal",
      status: "alert",
      statusLabel: "Revisar",
      detail: "El matrimonio de 1846 (004988696/220–221) dice «Maria de la Encarnacion Garcia» (Nicolas Pintor) y Margarita edad 20 (~1826). El nacimiento de 1848 (004988696/611) dice «Maria Rodriguez» (Nicolas Jornalero)."
    },
    {
      title: "Mariana Ábalos Romero (~1796) con hijo en 1808",
      status: "alert",
      statusLabel: "Pendiente",
      detail: "Tendría 12 años al nacer Juan Rodríguez de Avalo (GZVC-663). Probablemente nació ~10 años antes; requiere contraste con las partidas parroquiales de Jerez."
    },
    {
      title: "Dos homónimos Rafael Romero Bernal en 1914–1919 (KNLW-T8G vs KNLW-59P)",
      status: "resolved",
      statusLabel: "Separados",
      detail: "KNLW-T8G (img 970, nuestro candidato, soltero, madre viuda María Bernal Marín) vs KNLW-59P (img 384, hijo de José Romero Barrio y Ana Bernal Marín — ¡no confundir!)."
    },
    {
      title: "Vecinos puerta con puerta en 1904: Rafael Romero Bernal × Ángela Sucino",
      status: "probable",
      statusLabel: "Gran pista",
      detail: "Padrón de San Fernando 1904 (004988691/374): Casa #177 = Juan Susino Lagostena (Hortelano) + Ana Martinez Vila + Ángeles (6, n. 1898); Casa #178 = Pedro Romero (Chiclana) + María Bernal + Rafael Romero Bernal (7, n. mar 1897). Confirmar con literal de 1928."
    },
    {
      title: "Quintas 1868/1874 y hospital 1869 en Francisco Roncero Ortega",
      status: "resolved",
      statusLabel: "Descartados",
      detail: "1869 hospital (100604070/276: Romero, de Jerez, padres Vicente y Ana, Carrero) y 1874 #4 (004496972/138: Romero, Calle Molineros) son homónimos. 1868 #1 (Calle Molineros 24) probablemente también. Los libros de Los Barrios y Chiclana requieren consulta directa en archivo."
    },
    {
      title: "Huecos de indexación confirmados con controles",
      status: "lead",
      statusLabel: "Cobertura",
      detail: "Las defunciones de San Fernando (1899–1905) y los libros de Medina Sidonia (1850–1870) requieren consulta directa en Registro Civil y Archivo Diocesano."
    }
  ],

  surnameDrifts: [
    { canonical: "Benzo", seen: "Varco (1885–86 idx) · Berno (1889–90 idx) · Venso (1894) · Belizón (1904 tinta!)", note: "Confusión andaluza b/v, z/s y oído del escribiente" },
    { canonical: "Roncero", seen: "Romero (1889, 1904, 1912 tinta!, 1914–19)", note: "Buscar siempre ambos apellidos en padrones" },
    { canonical: "Romualdo", seen: "Roumaldo (1894, 1912 idx) · Ramualdo (1914–19 idx)", note: "Metátesis habitual en índices" },
    { canonical: "Terán", seen: "Tesan Trujillo (1889–90 idx!) · Feran (~1909) · Veran (1907–09) · Torres (1914!)", note: "Casi invisible sin búsquedas flexibles" },
    { canonical: "Pastoriza", seen: "Castorena (1899 idx) · Parbula (1852 civil idx)", note: "Muy deformado por OCR/indexación" },
    { canonical: "Sucino", seen: "Susino (1904 tinta!) · Sucino (~1907–08 tinta)", note: "Variante s/c habitual en San Fernando" },
    { canonical: "Ábalos", seen: "Abalos · Avalo · de Avalo · Abalo", note: "Variaciones ortográficas del siglo XIX" },
    { canonical: "Estudillo", seen: "Aparece en Ana Terán Estudillo y Ana/Carmen Sánchez Estudillo", note: "Posible parentesco o mismo entorno local" }
  ],

  towns: [
    { town: "San Fernando (Cádiz)", who: "Corazón de la familia: Vidal, Benzo, Roncero, Rodríguez Lá, Sánchez Cantos, Estudillo, Romero, Sucino, Lagóstena, Añino, Almagro, Martínez Vila y Bernal (Huerta del Contrabandista, Huerta del Placer, Pago Albenda, Salina Tres Amigos, C/ Real, C/ Alcedo, C/ Amargura, C/ Vidal, C/ Constitución)" },
    { town: "Génova y Liguria (Italia) · ¡4 linajes!", who: "Sestri Ponente / Génova: Giuseppe Agnino (1715) y Antonio Añino Marcenaro (Testamento 1791) · Gallaneto (Campomorone): Francisco Lagóstena Migliona (1782) · Sanvianzo: Lorenzo Marín (1783, Boda 1843) · San Giorgio di Bavari: Giuseppe Villa / José Vila (1790, Acta 1843) · Más rastro ligur en Bebelagua (Bevilacqua) y Caneva" },
    { town: "Campoo de Suso, Morancas (Cantabria) y Villanueva de Carrales (Burgos)", who: "Ocho partidas originales en San Martín de Soto (1687–1793) y arraigo hidalgo de los Mantilla en Soto documentado ya en 1595 (Real Chancillería de Valladolid): desde Roque Mantilla (Soto) y Doña María Mantilla García (natural de Morancas, antigua parroquia de San Lorenzo hoy casi despoblada), los Cabanzón (antiguo solar campurriano), Doña María de Terán, Mantilla de la Aceba, Gutiérrez Carrera e Ibáñez, hasta Juan Martínez y Micaela Díez (Villanueva de Carrales, Burgos) y su nieto Ciriaco Martínez Rodríguez (1793 → San Fernando)" },
    { town: "Valcarca · Binaced (Huesca, Aragón)", who: "Antonio Las Roeyal (n. 1791, citado «Balcarra, Huesca»): origen aragonés del apellido «Las / Laá / Lá / Laz» en San Fernando" },
    { town: "Madrid", who: "Francisco Vidal (n. ~1788, Villa y Corte de Madrid → Calafate en la Carraca) y pista notarial 1814 de D. Antonio Vidal (Calle de la Cruz Verde)" },
    { town: "Santiponce y Sevilla", who: "Francisco Bernal García (~1785, Soldado de Dragones de Santiponce — ¡colapso de pedigrí por partida doble en 1843!); Juana Vidal Benzo († 1885, Hospital Central de la Sangre)" },
    { town: "Morón de la Frontera (Sevilla)", who: "D.ª Mª de la Encarnación García Aguilar (~1779–1841), D. Simón García (campo) y D.ª Gertrudis Aguilar (Gen 8 probada en tinta en 1841)" },
    { town: "Jerez de la Frontera (Cádiz)", who: "Sebastián Romero y Francisca García (Gen 9 probada, ~1725, campo), Sebastiana Romero García (1751–1841, C/ Merced 20), Domingo Pastoriza y Luisa Guisado (origen corregido desde Sevilla)" },
    { town: "Sanlúcar de Barrameda (Cádiz)", who: "D. Nicolás Benzo (~1769–1843, pintor) y sus padres según acta original de 1843: D. Antonio Benzo y D.ª Dolores Sánchez (en conflicto con Savona)" },
    { town: "Medina Sidonia (Cádiz) · Doble puente", who: "Alonso Estudillo (1770, probado natural de Medina en acta de 1842) y los tres hermanos Ana (~1857), Isabel (~1860) y Antonio (~1862) Terán Estudillo" },
    { town: "El Puerto de Santa María (Cádiz)", who: "Antonio Sucino Marín (~1802) y Mª Dolores Lanceta Moreno (1800), probados naturales de El Puerto en tinta (acta de 1864)" },
    { town: "Chiclana de la Frontera (Cádiz)", who: "Antonio de Mérida y Rafaela Arriaza (boda 1804), Pedro Romero Macine (n. 1850, llegó a San Fernando ~1860), Leonor Ramos (~1884) y Manuela Muñoz Ramos (n. 1926)" },
    { town: "Puerto Real y Conil de la Frontera (Cádiz)", who: "Miguel Brenes (Conil, ~1770), Francisca Tocino y Juan Brenes Tocino (Puerto Real, ~1791–1850, probados en tinta); Francisco de Paula Roncero († 2004, Puerto Real)" },
    { town: "Alcalá de los Gazules y Bornos (Cádiz)", who: "Cristóbal Manuel Almagro Corrales (1734, casado en Alcalá en 1756, Libro 12/37) e Isabel María Corrales (Bornos, ~1707)" },
    { town: "Málaga y Cortes de la Frontera (Málaga)", who: "Cristóbal Almagro (1672) y María Jiménez (1677, Cortes de la Frontera, Gen 11); María Dolores Lanzetas (Málaga capital, probada en boda de 1843)" },
    { town: "Los Barrios (Cádiz)", who: "Francisco Roncero Ortega (n. 12/13 dic 1849, dentro del histórico clúster Roncero de exiliados de Gibraltar de 1704)" },
    { town: "Cádiz (capital)", who: "Andrés Bebelagua (~1750), Manuel Añino Copelo (n. 1778 en Cádiz, probado en defunción de 1851) y Manuela Muñoz Ramos († 2005)" }
  ],

  requests: [
    { target: "Registro Civil de San Fernando", channel: "Correo electrónico", date: "1 ene 2027", status: "Enviado · esperando", detail: "Literales de José Vidal Sánchez (1919/1990), Francisco de Paula Roncero (1921), Mª Carmen Romero Sucino (1928/2020), más opcionales Francisco Roncero Ortega (1899–1904) y Ramón Vidal Benzo (1904–1909)." },
    { target: "Registro Civil de Chiclana de la Frontera", channel: "Correo electrónico", date: "1 ene 2027", status: "Enviado · esperando", detail: "Literal de nacimiento de Manuela Muñoz Ramos (1926)." },
    { target: "Registro Civil de Cádiz", channel: "Correo electrónico", date: "1 ene 2027", status: "Enviado · esperando", detail: "Literal de defunción de Manuela Muñoz Ramos (2005)." },
    { target: "Registro Civil de Puerto Real", channel: "Correo electrónico", date: "1 ene 2027", status: "Enviado · esperando", detail: "Literal de defunción de Francisco de Paula Roncero Rodríguez (2004)." },
    { target: "Archivo Histórico Diocesano de Cádiz", channel: "Formulario web (Obispado)", date: "1 ene 2027", status: "Enviado · esperando", detail: "Bautismos de Ana (~1857–63), Isabel (1860) y Antonio (1862) Terán Estudillo en Medina Sidonia." }
  ],

  // 41 real cropped manuscript scans (1687–1924) stored locally in assets/docs/
  artifacts: [
    {
      id: "doc-1687-boda-roque-mantilla",
      year: 1687,
      dateLabel: "20 jul 1687",
      title: "Velación de Roque Mantilla y D.ª María Mantilla García — ¡Manuscrito más antiguo (1687 · Siglo XVII)!",
      place: "Soto (Campoo de Suso) y Morancas (Campoo de Enmedio), Cantabria",
      cite: "Diócesis de Santander · San Martín de Soto · Libro 5698 (Casados 1677–1725) · Img 336/1087 · nº 27 · S3HY-6SV7-XMS",
      img: "assets/docs/doc-1687-boda-roque-mantilla.jpg",
      url: "https://familysearch.org/ark:/61903/3:1:S3HY-6SV7-XMS?cc=2078544&wc=Q6MC-P2Z%3A357504401%2C360851901%2C357733502%2C360853201",
      branch: "romero",
      grade: "proven",
      peopleIds: ["CANT-RM", "CANT-DMAM"],
      whyItMatters: "Manuscrito original más antiguo de toda la colección (20 de julio de 1687, con 340 años de antigüedad): acredita en tinta a Roque Mantilla como natural de Soto y desvela un nuevo origen cántabro para Doña María Mantilla García: el lugar de Morancas (Campoo de Enmedio).",
      transcription: "«27 · En el lugar de soto a Veinte dias del mes de Julio de mill ss.tos y ochenta y siete años, Yo el L.do D.n Fran.co Garzia de Colmenares y queuedo, Cura y Capellan en dho lug.r Bele yn facie eclesię a Roque Mantilla natural deste lugar y a d.ª Maria ^M.lla^ Garzia natural de el de Morancas, Siendo testigos Ju.n Mantilla y Pedro Garzia de soto Vz.os y naturales deste lug.r y por Verdad lo firmo fho ut supra = D.n Fran.co G.a de Colmenares y queuedo.»"
    },
    {
      id: "doc-1692-bautismo-juan-cabanzon",
      year: 1692,
      dateLabel: "6 ago 1692",
      title: "Bautismo de Juan Rodríguez Cabanzón — Primer bautismo del siglo XVII (1692)",
      place: "Soto, Hermandad de Campoo de Suso, Cantabria (San Martín)",
      cite: "Diócesis de Santander · San Martín de Soto · Bautismos 1613–1835 · Img 270/1087 · Folio 28v, nº 102 · S3HY-6SV7-FF6",
      img: "assets/docs/doc-1692-bautismo-juan-cabanzon.jpg",
      url: "https://familysearch.org/ark:/61903/3:1:S3HY-6SV7-FF6?cc=2078544&wc=Q6MC-P2Z%3A357504401%2C360851901%2C357733502%2C360853201",
      branch: "romero",
      grade: "proven",
      peopleIds: ["CANT-JRC", "CANT-FRC", "CANT-MDT"],
      whyItMatters: "Primer bautismo del siglo XVII en la colección (6 de agosto de 1692, 335 años): prueba en tinta original a Juan Rodríguez Cabanzón (Gen 10) y el tratamiento de «Doña» de su madre Doña María de Terán (Gen 11).",
      transcription: "«En el lug.r de Soto a seis dias del mes de agosto año de mill seis.tos y nobenta y dos Yo el Ldo. D.n Diego de Quebedo Hoyos Cura Beneficiado en dho lug.r Bautice puse oleo y chrisma a Ju.n Hijo lexitimo de Fr.co de Cabanzon y de Doña M.ª de Teran Vezinos deste lug.r de Soto fueron sus Padrinos el Ldo. D.n Roque Carrera y Doña Angela [?Cabanzon]...»"
    },
    {
      id: "doc-1697-bautismo-maria-mantilla",
      year: 1697,
      dateLabel: "30 ago 1697",
      title: "Bautismo de Mª Josefa Mantilla García — Segundo manuscrito del siglo XVII (1697)",
      place: "Soto, Hermandad de Campoo de Suso, Cantabria (San Martín)",
      cite: "Diócesis de Santander · San Martín de Soto · Bautismos 1613–1835 · Img 272/1087 · Folio 32r, nº 118 · S3HY-6SV7-L5W",
      img: "assets/docs/doc-1697-bautismo-maria-mantilla.jpg",
      url: "https://familysearch.org/ark:/61903/3:1:S3HY-6SV7-L5W?cc=2078544&wc=Q6MC-P2Z%3A357504401%2C360851901%2C357733502%2C360853201",
      branch: "romero",
      grade: "proven",
      peopleIds: ["CANT-DBM", "CANT-RM", "CANT-DMAM"],
      whyItMatters: "Segundo manuscrito del siglo XVII (30 de agosto de 1697): prueba en tinta el bautismo de Doña María Josefa Bernarda Mantilla (Gen 10) y confirma el segundo apellido «García» y tratamiento de «Doña» de su madre, Doña María Ana Mantilla y García (Gen 11).",
      transcription: "«118 · En el lug.r de Soto a treinta dias del mes de agosto año de mil seiscientos y nobenta y siete Yo el Ldo. D.n Fr.co de Queuedo... Bapticé y puse oleo y chrisma a M.ª Josepha hixa lexitima de Roque Mantilla y de D.ª M.ª M.lla y Garzia Vz.os deste lug.r fue su padrino D.n Pedro Garcia de Soto...»"
    },
    {
      id: "doc-1723-bautismo-maria-mantilla-gtz",
      year: 1723,
      dateLabel: "26 abr 1723",
      title: "Bautismo de María Mantilla Gutiérrez — Cuatro abuelos del siglo XVII en tinta (1723)",
      place: "Soto, Hermandad de Campoo de Suso, Cantabria (San Martín)",
      cite: "Diócesis de Santander · San Martín de Soto · Bautismos 1613–1835 · Imgs 421–422/1087 · Folio 166r, nº 252 · S3HY-6SV7-553",
      img: "assets/docs/doc-1723-bautismo-maria-mantilla-gtz.jpg",
      url: "https://familysearch.org/ark:/61903/3:1:S3HY-6SV7-553?cc=2078544&wc=SDPD-FMS%3A357504401%2C360851901%2C357733502%2C360853201",
      branch: "romero",
      grade: "proven",
      peopleIds: ["LKSV-M9G", "CANT-JMA", "CANT-MGC", "CANT-JM", "CANT-ICG", "CANT-LGC", "CANT-MI"],
      whyItMatters: "Caligrafía espléndida de 1723 que completa los 8 abuelos de la Generación 11 en Soto: prueba a Juan Mantilla de la Aceba (menor en días) y María Gutiérrez Carrera (Gen 10) y a los cuatro abuelos Juan Mantilla, Isabel Carrera García, Lucas Gutiérrez Carrera (difunto) y María Ibáñez.",
      transcription: "«Nacio Maria en 18 de abril de 1723 · 252 · En Veinte y Seis dias del mes de abril del año de mil Setecientos y Veinte y tres Yo D.n Franc.o Carrera de los Rios Cura Beneficiado en este lugar de Soto Bautice Solemnemente... por nombre Maria a una niña q.e nacio en diez y ocho dias de dho mes y año hija lexitima de Juan Mantilla de la Aseba menor en dias y de Maria Gutierrez Carrera V.nos deste dho lugar, es nieta dha niña por linea paterna de Juan Mantilla y de Ysabel Carrera Garcia y por la materna de Lucas Gutierrez Carrera difunto y de Maria Ybañez...»"
    },
    {
      id: "doc-1730-bautismo-cabanzon",
      year: 1730,
      dateLabel: "10 nov 1730",
      title: "Bautismo de Francisco Antonio Rodríguez Cabanzón — San Martín de Soto (1730 · Gen 11)",
      place: "Soto, Hermandad de Campoo de Suso, Cantabria (San Martín)",
      cite: "Diócesis de Santander · San Martín de Soto · Bautismos 1613–1835 · Img 460/1087 · nº 39 · S3HY-6SV7-Z78",
      img: "assets/docs/doc-1730-bautismo-cabanzon.jpg",
      url: "https://familysearch.org/ark:/61903/3:1:S3HY-6SV7-Z78?cc=2078544&wc=Q6MC-P2Z%3A357504401%2C360851901%2C357733502%2C360853201",
      branch: "romero",
      grade: "proven",
      peopleIds: ["LVNF-JT9", "CANT-JRC", "CANT-DBM", "CANT-FRC", "CANT-MDT", "CANT-RM", "CANT-DMAM"],
      whyItMatters: "Manuscrito parroquial de 1730 que enlaza en tinta original a los padres de Gen 10 (Juan Rodríguez Cabanzón y Doña María Josefa Bernarda Mantilla) con los cuatro abuelos paternos y maternos del siglo XVII (Gen 11) en Soto, Cantabria.",
      transcription: "«nacio Fran.co en 3 de Noviembre de 1730 años · 39 · a diez de Noviembre de dicho año Yo D.n Sebastian Mantilla Cura Beneficiado de este lugar de Soto baptize solemnemente... por nombre Fran.co Antonio... hijo lexitimo de Juan Rod.z Cabanzon y de Maria Josepha Bernarda su lexitima muger... nieto por linea Paterna de Fran.co Rod.z Cabanzon maior en dias y de Maria de Theran... y por la materna de Roque Mantilla y de D.ª Maria Ana Mantilla difuntos Vecinos que fueron de dho lugar de Soto.»"
    },
    {
      id: "doc-1757-bautismo-antonia-cabanzon",
      year: 1757,
      dateLabel: "16 may 1757",
      title: "Bautismo de Antonia Rodríguez Cabanzón — San Martín de Soto (1757)",
      place: "Soto, Hermandad de Campoo de Suso, Cantabria (San Martín)",
      cite: "Diócesis de Santander · San Martín de Soto · Bautismos 1613–1835 · Imgs 551–552/1087 · S3HY-6SV7-K4N",
      img: "assets/docs/doc-1757-bautismo-antonia-cabanzon.jpg",
      url: "https://familysearch.org/ark:/61903/3:1:S3HY-6SV7-K4N?cc=2078544&wc=Q6MC-P2Z%3A357504401%2C360851901%2C357733502%2C360853201",
      branch: "romero",
      grade: "proven",
      peopleIds: ["KNBZ-X93", "LVNF-JT9", "LKSV-M9G", "CANT-JRC", "CANT-DBM"],
      whyItMatters: "Confirma el nacimiento de Antonia (12 may 1757), revela que su madre María Mantilla era viuda de un matrimonio anterior y corrobora a los abuelos paternos Juan Rodríguez Cabanzón y Doña Bernarda Mantilla (ya difunta).",
      transcription: "«en diez y seis dias del mes de Mayo de mil setecientos cinquenta y siete... bautizé solemnemente... por nombre Antonia a una niña que nacio el dia Doze de dho mes y año hija de Fran.co Rodriguez y de Maria Mantilla el dho natural de este dho lugar y la dha viuda de Manuel [?Lozano|?Alonso]... Abuelos Paternos Juan Rodriguez Cabanzon y D.ª Bernarda Mantilla difunta su legitima muger.»"
    },
    {
      id: "doc-1781-boda-martinez-cabanzon",
      year: 1781,
      dateLabel: "3 nov 1781",
      title: "Matrimonio de Juan Martínez Díez y Antonia Rodríguez Cabanzón — Burgos y Cantabria (1781)",
      place: "Soto, Hermandad de Campoo de Suso, Cantabria (San Martín)",
      cite: "Diócesis de Santander · San Martín de Soto · Matrimonios 1594–1849 · Imgs 651–652/1087 · S3HY-6SV7-GK1",
      img: "assets/docs/doc-1781-boda-martinez-cabanzon.jpg",
      url: "https://familysearch.org/ark:/61903/3:1:S3HY-6SV7-GK1?cc=2078544&wc=Q6MC-P2Z%3A357504401%2C360851901%2C357733502%2C360853201",
      branch: "romero",
      grade: "proven",
      peopleIds: ["KNBZ-X99", "KNBZ-X93", "LVNF-JWC", "LVNF-JZJ", "LVNF-JT9", "LKSV-M9G"],
      whyItMatters: "Une en tinta a la familia de Villanueva de Carrales (Burgos, certificada por su párroco D. Santiago Sedano) con los Rodríguez Cabanzón de Ormas y Soto (Cantabria).",
      transcription: "«en tres dias del mes de Noviembre de mil setecientos ochenta y uno... asi en este lugar como en el de Villanueva de Carrales como consto por certificacion de D.n Santiago Sedano Cura en dho lugar... despose y vele in facie Ecclesiae a Juan Martinez... y a Antonia Rodriguez Cabanzon hija de Fran.co Rodriguez Cabanzon Vec.º de el lugar de Ormas y de Maria Mantilla difunta Vec.ª que fue de este referido de Soto.»"
    },
    {
      id: "doc-1791-testamento-anino",
      year: 1791,
      dateLabel: "9 may 1791",
      title: "Testamento de Antonio Añino (firma «Antonio Agnino» · Génova, 1791)",
      place: "Villa de la Real Isla de León (San Fernando)",
      cite: "cc=1918906 · Protocolo 100, 1791 (José Gutiérrez) · Imgs 48–54/138 · ARK 33S7-9GT3-7J",
      img: "assets/docs/doc-1791-testamento-anino.jpg",
      url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9GT3-7J?cc=1918906&i=47",
      branch: "romero",
      grade: "proven",
      peopleIds: ["KNR4-7HL", "L849-Y4F", "LYBP-TYT", "LYBP-TX6", "L849-Y7W"],
      whyItMatters: "Testamento notarial más antiguo de la galería (sello real de Carlos IV, 1791): prueba en tinta el origen en la República de Génova y la Generación 10 (Josef y María Marcenara).",
      transcription: "«Sello Quarto, Veinte Maravedís, Año de Mil Setecientos Noventa y Uno · Testamento de Antonio Añino · Sea notorio que yo Antonio Añino, hijo de Josef, y de María Marcenara su lex.ma Consorte mis difuntos Padres, natural de la Ciudad y República de Génova, de estado Casado con Ana María Copela, de edad de cincuenta y dos años, vecino de esta villa...» (Firmado: Antonio Agnino)."
    },
    {
      id: "doc-1793-bautismo-cantabria",
      year: 1793,
      dateLabel: "18 jun 1793",
      title: "Bautismo de Ciriaco Martínez Rodríguez — San Martín de Soto (Cantabria · Gen 9 en tinta)",
      place: "Soto, Hermandad de Campoo de Suso, Cantabria",
      cite: "cc=2078544 (Diócesis de Santander) · DGS 004392826 · Img 864/1087 · Folio 159, nº 38 · ARK S3HY-6SV7-CYD",
      img: "assets/docs/doc-1793-bautismo-cantabria.jpg",
      url: "https://familysearch.org/ark:/61903/3:1:S3HY-6SV7-CYD?cc=2078544&wc=Q6MC-P2Z%3A357504401%2C360851901%2C357733502%2C360853201",
      branch: "romero",
      grade: "proven",
      peopleIds: ["KNB9-H8Y", "KNBZ-X99", "KNBZ-X93", "LVNF-JWC", "LVNF-JZJ", "LVNF-JT9", "LKSV-M9G"],
      whyItMatters: "Partida original de 1793 que prueba el origen cántabro en Soto (Campoo de Suso), los 4 abuelos de Gen 9 y precisa el origen paterno en Villanueva de Carrales (Alfoz de Bricia, Burgos) y Ormas (Cantabria).",
      transcription: "«En 18 dias d Junio d 1793 · Folio 159 · 38. puse el Santo Oleo, y Crisma, y por nombre Ciriaco à un niño que nacio el dia Catorze de dho mes hijo legitimo de Juan Martinez, y de Antonia Rodriguez Cabanzon... Abuelos Paternos Juan Martinez y Micaela Diez, Vecinos que fueron y ella lo es de el lugar de Villanueva de Carrales y los Maternos Fran.co Rodriguez Cabanzon Vecino del lugar de Hormas y Maria Mantilla difunta Vecina que fue de este de Soto.»"
    },
    {
      id: "doc-1814-poder",
      year: 1814,
      dateLabel: "2 sep 1814",
      title: "Poder especial de Don Francisco Vidal (Calle de la Cruz Verde, Madrid)",
      place: "San Fernando → Madrid",
      cite: "DGS 005413929 · Testamentos San Fernando 1813–1814 · Imgs 884–887 · ARK 3QS7-89MF-WFDN",
      img: "assets/docs/doc-1814-poder-vidal.jpg",
      url: "https://www.familysearch.org/ark:/61903/3:1:3QS7-89MF-WFDN?view=fullText&keywords=Francisco%20Vidal%2CMadrid&searchForm=advanced&lang=en",
      branch: "vidal",
      grade: "lead",
      peopleIds: ["GWJY-BH3", "LEAD-AV-1814", "COL-MVD-1814"],
      whyItMatters: "Pista notarial más antigua de la rama Vidal: nombra a su padre difunto D. Antonio Vidal, a su hermano Manuel Vidal y un legado de 500 pesos fuertes sobre una casa en Madrid.",
      transcription: "«Sello Quarto, Quarenta Maravedís, Año de Mil Ochocientos Catorce... Don Francisco Vidal, Soldado del cuerpo de Voluntarios distinguidos de esta Ciudad, de estado casado, y Vecino de ella... siendo yo y Manuel Vidal, mi hermano, únicos herederos del citado nuestro Padre D. Antonio Vidal... quinientos pesos fuertes señalados en una casa... sita en la Calle de la Cruz Verde de la Villa y Corte de Madrid...» (Firmado: Francisco Vidal)."
    },
    {
      id: "doc-1841-sebastiana",
      year: 1841,
      dateLabel: "24 may 1841",
      title: "Defunción civil de Sebastiana Romero García (prueba Gen 9)",
      place: "Jerez de la Frontera, Cádiz",
      cite: "DGS 005158455 · Defunciones 1841–42 · Libro 76, Núm. 302 · Img 154/647 · ARK QLYZ-LNQK",
      img: "assets/docs/doc-1841-sebastiana-romero.jpg",
      url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9YTB-S9NM?view=explore&action=view&cc=2015325",
      branch: "roncero",
      grade: "proven",
      peopleIds: ["GZ71-XYD", "GY6T-2KH", "GY6T-KWZ"],
      whyItMatters: "Documento primario más antiguo que prueba directamente la Generación 9: Sebastián Romero y Francisca García, naturales de Jerez, profesión Campo.",
      transcription: "«Su enfermedad: tisis pulmonar · Testamento: no lo hizo · Vivía en: la Calle de la Merced nº 20 · Se ha enterrado en: el Cementerio general · Padres: Sebastián Romero y Franca. García · Pueblo de su naturaleza: ambos de esta Ciud. · Provincia: Cádiz · Su profesión: Campo»."
    },
    {
      id: "doc-1843-nicolas-benzo",
      year: 1843,
      dateLabel: "15 may 1843",
      title: "Defunción civil de D. Nicolás Benzo (conflicto Savona vs Sanlúcar)",
      place: "San Fernando, Cádiz (Calle de Vidal nº 19)",
      cite: "DGS 004988695 Item 2 · Estado civil 1842–45 · Img 339/599 · N.º 174 · ARK 33S7-9RLT-2C7",
      img: "assets/docs/doc-1843-nicolas-benzo.jpg",
      url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RLT-2C7?view=fullText&keywords=Nicol%C3%A1s%2CBenzo%2Cmuerto&searchForm=advanced&lang=fr&groupId=M94X-QQZ",
      branch: "vidal",
      grade: "proven",
      peopleIds: ["GQTR-62T", "G15H-9C6", "G154-4QR", "COL-LCB-1811"],
      whyItMatters: "Prueba la defunción de D. Nicolás Benzo en la misma Calle de Vidal nº 19 (firmada por su hijo Luís Benzo) y destapa un conflicto crítico: nombra a D. Antonio Benzo y D.ª Dolores Sánchez (Sanlúcar), NO a Francisco Benzo de Savona.",
      transcription: "«N.º 174 · S. Fernando 15 de Mayo de 1843 – hoy ha muerto D. Nicolás Benzo natural de Sanlúcar Barrameda edad 74 años, casado, de una [?nephritis|?nefritis], no testó, vivía Calle de Vidal n.º 19... Padres = D. Ant.º Benzo de Sanlúcar [Tintorero|Pintorero], y D.ª Dolores Sánchez de Sanlúcar · [Firma:] Su hijo / Luís Benzo»."
    },
    {
      id: "doc-1846-boda-vidal",
      year: 1846,
      dateLabel: "Abr 1846",
      title: "Matrimonio de Juan Vidal Soler y Margarita Benzo García",
      place: "San Fernando, Cádiz (Parroquia Castrense)",
      cite: "DGS 004988696 · Estado civil 1845–48 · Imgs 220–221/773 · ARK 33SQ-GRG2-91PC",
      img: "assets/docs/doc-1846-boda-vidal-benzo.jpg",
      url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRG2-91PC?view=fullText&action=view&cc=2015325",
      branch: "vidal",
      grade: "proven",
      peopleIds: ["GWJB-MRP", "GWJY-BJ4", "GWJY-BH3", "GWJB-9MH", "GQTR-62T", "GQTR-8XL"],
      whyItMatters: "Prueba a los 4 padres en tinta original, confirma que padre e hijo eran Calafates en el Arsenal de la Carraca y corrige la edad de Margarita a 20 años (~1826).",
      transcription: "«Juan Vidal, natural y vecino de esta Ciudad, Calafate en el Arsenal de la Carraca, hijo legítimo de Fran.co Vidal Calafate y de Josefa Soler... contrae Matrimonio con Margarita Venzo... hija legítima de Nicolás Venzo, Pintor y de María de la Encarnación García... de edad de veinte y cinco él y ella de veinte»."
    },
    {
      id: "doc-1846-boda-pastoriza",
      year: 1846,
      dateLabel: "15 ago 1846",
      title: "Matrimonio de Domingo Rodríguez y Benita Pastoriza",
      place: "Jerez de la Frontera (Parroquia de San Marcos)",
      cite: "DGS 005586097 · Matrimonios Libro 41 · Img 135/246 · ARK 3QS7-89S6-66WX",
      img: "assets/docs/doc-1846-boda-rodriguez-pastoriza.jpg",
      url: "https://www.familysearch.org/ark:/61903/3:1:3QS7-89S6-66WX?view=explore&action=view&cc=2015325",
      branch: "roncero",
      grade: "proven",
      peopleIds: ["LDQ1-HTJ", "LDQ1-CQT", "G2L2-MZJ", "G2L2-6Z4", "LDQ1-CH7", "LDQ1-CCK"],
      whyItMatters: "Prueba a los 4 padres (Gen 7) y confirma que Benita Pastoriza, Domingo Pastoriza y Luisa Guisado eran naturales de Jerez de la Frontera, NO de Sevilla.",
      transcription: "«Domingo Rodríguez, natural de esta de Jerez, edad 24 años, del Campo... con Benita Pastoriza, natural de esta de Jerez, edad 27 años... Padres del contrayente: Manuel Rodríguez (del Campo) y Mariana Ávalos. Padres de la contrayente: Domingo Pastoriza (Jerez, Campo) y Luisa Guisado»."
    },
    {
      id: "doc-1848-nacimiento-ramon",
      year: 1848,
      dateLabel: "16 feb 1848",
      title: "Nacimiento civil de Ramón Francisco Vidal Benzo",
      place: "San Fernando, Cádiz",
      cite: "DGS 004988696 · Estado civil 1845–48 · Img 611/773 · ARK 33SQ-GRG2-SS2N",
      img: "assets/docs/doc-1848-nacimiento-ramon-vidal.jpg",
      url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRG2-SS2N?wc=QD7V-CVB%3A377115001%2C377115002%2C377705201%26cc%3D2015325&cc=2015325&lang=en&i=800",
      branch: "vidal",
      grade: "proven",
      peopleIds: ["GWJB-MYX", "GWJB-MRP", "GWJY-BJ4", "GWJY-BH3", "GWJB-9MH"],
      whyItMatters: "Prueba la filiación de Ramón Francisco Vidal Benzo y confirma en tinta que su abuelo paterno Francisco Vidal era «Propietario, natural de Madrid».",
      transcription: "«Ramón Francisco que nació en 16 [feb 1848] a las 2 de la madrugada, hijo legítimo de Juan Vidal Calafate del Arsenal de la Carraca y de Margarita Benzo... Abuelos Paternos: Francisco Vidal, Propietario natural de Madrid, y Josefa Soler natural de S. Fernando»."
    },
    {
      id: "doc-1850-juan-brenes",
      year: 1850,
      dateLabel: "12 mar 1850",
      title: "Defunción civil de Juan Brenes (prueba Gen 8 de Conil y Puerto Real)",
      place: "San Fernando, Cádiz (Iglesia Mayor)",
      cite: "DGS 004988697 · Estado civil 1849–54 · Img 93/1073 · #7 en 12 · ARK 33SQ-GRGM-9LKM",
      img: "assets/docs/doc-1850-juan-brenes.jpg",
      url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRGM-9LKM?i=92&cc=2015325",
      branch: "roncero",
      grade: "proven",
      peopleIds: ["GWJF-TG1", "LHGZ-K3P", "LHGZ-K85", "GWJF-PPH"],
      whyItMatters: "Prueba en tinta la Generación 8 de la rama Rodríguez/Lá/Brenes: Miguel Brenes (natural de Conil) y Francisca Tocino (natural de Puerto Real), y corrige el nacimiento de Juan a ~1791–92.",
      transcription: "«7. En 12 [mar 1850]. — Juan Brenes de 58 años n.l de Puerto R.l viudo de Dolores Romero, é hijo de Miguel n.l de Conil y de Fran.ca Tocino n.l de Puerto R.l falleció hoy de enfer[medad] [?crónica del hígado] no testó»."
    },
    {
      id: "doc-1842-maria-almagro",
      year: 1842,
      dateLabel: "9 may 1842",
      title: "Defunción de María Almagro — Alerta de conflicto sobre los Almagro (1672)",
      place: "San Fernando, Cádiz (Calle de Caserones nº 2)",
      cite: "DGS 004988695 · Defunciones 1838–1844 · Img 468/1011 (Nº 171) · ARK 33SQ-GRLT-GB2",
      img: "assets/docs/doc-1842-maria-almagro.jpg",
      url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRLT-GB2?cc=2015325&wc=QD7V-CV3%3A377115001%2C377115002%2C377691001&i=467",
      branch: "romero",
      grade: "proven",
      peopleIds: ["KNR4-7SG", "L8WP-J54"],
      whyItMatters: "Contraste curioso: aunque coincide fecha (9 may 1842), edad (65) y estado (casada), el parte municipal sin pariente firmante anotó «Ant.º Almagro y Mª García»; los libros parroquiales (Iglesia Mayor y Alcalá de los Gazules, 1756) respaldan a Cristóbal Almagro y Mª Josefa Rodríguez.",
      transcription: "«S.n Fern.do 9 de Mayo de 1842, hoy ha muerto Maria Almagro, nat.l de esta Ciudad, edad 65 a.s, Casada, pulmonia, no testó, vivia Calle de Caserones nº 2... Padres: Ant.o Almagro, nat.l de S.n Fern.do, Hortelano, y Mª Garcia, n.l de S.n Fern.do. — No tiene pariente q.e firme.»"
    },
    {
      id: "doc-1842-estudillo-bevelagua",
      year: 1842,
      dateLabel: "23 oct 1842",
      title: "Nacimiento en Calle Real nº 164 — Alonso Estudillo (Medina Sidonia) y Joaquina Bevelagua",
      place: "San Fernando, Cádiz (Calle Real nº 164)",
      cite: "DGS 004988695 · Nacimientos 1838–1844 · Img 600/1011 (Nº 444) · ARK 33S7-9RLT-LSJ",
      img: "assets/docs/doc-1842-estudillo-bevelagua.jpg",
      url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RLT-LSJ?cc=2015325&i=599",
      branch: "vidal",
      grade: "proven",
      peopleIds: ["LYVG-MVX", "LYVG-MV5", "LTRB-YCG"],
      whyItMatters: "Prueba en tinta a los padres de Diego Estudillo Bebelagua y desvela que Alonso Estudillo procedía de Medina Sidonia, mientras Joaquina Bevelagua era natural de San Fernando.",
      transcription: "«Nº 444 · 23 de Octubre de 1842... Calle Real nº 164... Padres: Ant.o de Rojas y Patrocinio Estudillo... Abuelos Maternos: Alonso Estudillo, nat.l de Medina Sidonia, y Joaquina Bevelagua, nat.l de S.n Fern.do.»"
    },
    {
      id: "doc-1843-boda-bernal-marin",
      year: 1843,
      dateLabel: "18 ene 1843",
      title: "Boleta de boda de Joaquín Bernal y María Marín — Dragones de Santiponce y Génova",
      place: "San Fernando, Cádiz (Calle Real junto á la Capilla de la Salud · Parroquia de San Pedro)",
      cite: "DGS 004988695 · Matrimonios 1838–1844 · Img 611/1011 · ARK 33SQ-GRLT-LR3",
      img: "assets/docs/doc-1843-boda-bernal-marin.jpg",
      url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRLT-LR3?cc=2015325&wc=QD7V-CV3%3A377115001%2C377115002%2C377691001",
      branch: "romero",
      grade: "proven",
      peopleIds: ["KNYG-2H5", "K4PN-2RM", "M8J5-Z7J", "LCPG-FR2", "KNYG-248", "KNYG-2XT"],
      whyItMatters: "Una sola boleta manuscrita desvela orígenes extraordinarios en Gen 7: Francisco Bernal (Soldado de Dragones, Santiponce, Sevilla), Micaela Ruiz (San Fernando), Lorenzo Marín (Sanvianzo, Génova) y María Lanzeta (Málaga).",
      transcription: "«Joaquin Bernal (30, Jornalero) contrae Matrimonio con Maria Marin (21), viven Calle R.l Junto á la Capilla de la Salud... Padres del Contrayente: Francisco Bernal (Soldado de Dragones, Santiponce, Sevilla) y Micaela Ruiz (San Fernando). Padres de la Contrayente: Lorenzo Marin (Jornalero, Sanvianzo, Genova) y Maria Lanzeta (Malaga). San Fernando diez y ocho de Enero de mil ochocientos cuarenta y tres.»"
    },
    {
      id: "doc-1843-angela-vila-bernal",
      year: 1843,
      dateLabel: "29 nov 1843",
      title: "Nacimiento de Ángela Vila Bernal — San Giorgio di Bavari (Génova) y colapso de pedigrí Bernal",
      place: "San Fernando, Cádiz (Calle P.º de Cam[?brio] nº 4)",
      cite: "DGS 004988695 · Nacimientos 1838–1844 · Img 867/1011 (Nº 94) · ARK 33SQ-GRLT-2WQ",
      img: "assets/docs/doc-1843-angela-vila-bernal.jpg",
      url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRLT-2WQ?cc=2015325&wc=QD7V-CV3%3A377115001%2C377115002%2C377691001",
      branch: "romero",
      grade: "proven",
      peopleIds: ["L26D-V1W", "L84K-CQZ", "L89K-2QN", "KNWK-T9V", "KNHW-DN7", "M8J5-Z7J", "LCPG-FR2"],
      whyItMatters: "Acta extraordinaria: corrige el nacimiento de Ángela al 29 nov 1843, prueba otro abuelo genovés («José Vila de S Jorge de Bavari en Génova») y destapa un colapso de pedigrí con los Bernal Ruiz de Santiponce (Sevilla).",
      transcription: "«Nº 94 · S. Fernando – Nacim.to de una niña llamada Angela el dia 29. de Noviembre de 1843 a las 2 de mañana Calle P.o de Cam[?brio] Nº 4... Padres Sant.o [tachado: Sumarriba; encima: Vila] de S Fernando, Hortelano, Ana Bernal de esta – Abuelos Paternos José Vila de S Jorge de [?Babay|Bavari] en Genova, Maria Sumarriva – Abuelos Maternos = Fran.co Bernal de Santi-Ponce Prov.a de Sevilla y Micaela Ruis de S Fern.do.»"
    },
    {
      id: "doc-1843-nacimiento-lagostena-anino",
      year: 1843,
      dateLabel: "2 oct 1843",
      title: "Nacimiento de Ángela Lagóstena Añino — Gallaneto (Génova) y puente Añino–Almagro",
      place: "San Fernando, Cádiz (Huerta)",
      cite: "DGS 004988695 · Nacimientos 1838–1844 · Img 851/1011 · ARK 33SQ-GRLT-2SR",
      img: "assets/docs/doc-1843-nacimiento-lagostena-anino.jpg",
      url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRLT-2SR?cc=2015325&wc=QD7V-CV3%3A377115001%2C377115002%2C377691001&i=850",
      branch: "romero",
      grade: "proven",
      peopleIds: ["KGSB-KTJ", "KGSB-K1D", "KD78-SC8", "KD1K-3ZD", "L849-Y7W", "KNR4-7SG"],
      whyItMatters: "Doble puente en una sola acta de 1843: prueba en tinta que Francisco Lagóstena y sus padres Domingo y María eran de «Gallaneto en Génova», y que Francisca Añino era hija de Manuel Añino (Cádiz) y María Almagro (San Fernando).",
      transcription: "«S.n Fern.do Nacim.to de una niña llamada Angela el dia 2 de Octubre de 1843 á las 7 de la noche... Padres: Fran.co Lagostena, nat.l de Gallaneto en Genova, Hortelano, y Fran.ca Añino nat.l de esta. Abuelos Paternos: Domingo Lagostena nat.l de id., y Maria [?Migliona], nat.l de id. Maternos: Man.l Añino, nat.l de Cadiz, y Maria Almagro, nat.l de S.n Fern.do.»"
    },
    {
      id: "doc-1844-matricula-jose-vila",
      year: 1844,
      dateLabel: "~1844",
      title: "Matrícula de Extranjero de José Vila — «Continuar bajo el pabellón de su nación» (Cerdeña)",
      place: "San Fernando, Cádiz",
      cite: "DGS 004988682 · Padrones 1793–1846 · Img 603/722 · ARK 33S7-9RGW-SMS5",
      img: "assets/docs/doc-1844-matricula-jose-vila.jpg",
      url: "https://familysearch.org/ark:/61903/3:1:33S7-9RGW-SMS5?cc=2015325&wc=QD7V-CVW%3A377115001%2C377115002%2C377472301",
      branch: "romero",
      grade: "proven",
      peopleIds: ["KNWK-T9V", "KNHW-DN7", "L84K-CQZ"],
      whyItMatters: "Documento excepcional ante el Alcalde Constitucional: revela que José Vila llegó de San Giorgio di Bavari hacia 1810–1811 (en pleno Sitio de Cádiz!), enumera sus 9 hijos y declara su voluntad de permanecer bajo bandera del Reino de Cerdeña.",
      transcription: "«pareció José Vila, nat.l de S. Jorge de [?Babay|Bavary]... casado con Teresa Sumarriba nat.l de esta, de cuyo matrimonio tubo por hijos á Santiago, M.a, Esteban, Teresa, José, Mig.l, Juan Man.l, Joaq.n y Ant.o... de ejercicio hortelano, tiene treinta y cuatro años de resid.a y es su boluntad continuar bajo el pabellon de su nacion.»"
    },
    {
      id: "doc-1850-jose-vila",
      year: 1850,
      dateLabel: "10 may 1850",
      title: "Defunción de José Vila (Patio de Cambiazo) — Prueba Gen 9 en Génova (Reino de Cerdeña)",
      place: "San Fernando, Cádiz (Patio de Cambiazo)",
      cite: "DGS 004988697 · Defunciones 1849–1854 · Img 128/1073 (8. En 10.) · ARK 33S7-9RGM-9K5Z",
      img: "assets/docs/doc-1850-jose-vila.jpg",
      url: "https://familysearch.org/ark:/61903/3:1:33S7-9RGM-9K5Z?wc=QD7V-CJP%3A377115001%2C377115002%2C377721101%26cc%3D2015325&cc=2015325",
      branch: "romero",
      grade: "proven",
      peopleIds: ["KNWK-T9V", "KNHW-DN7", "KN4S-1QJ", "KN47-ZX9"],
      whyItMatters: "Prueba en tinta a los padres genoveses Francisco y María Vila (Gen 9), corrige la muerte al 9 de mayo de 1850 (hidropesía) y descifra el domicilio familiar: Patio de Cambiazo.",
      transcription: "«8. En 10. José Vila, de 60 a.s, nat.l de S.n Jorge Reyno de Cerdeña, casado con M.a Sumarriba, fall.o ayer de hidropesía, no testó. Era h.o de Fran.co y de M.a Vila, nat.s de id. Vivia Patio de Cambiazo.»"
    },
    {
      id: "doc-1851-manuel-anino",
      year: 1851,
      dateLabel: "28 feb 1851",
      title: "Defunción de Manuel Añino Copelo — Hospital de Caridad de San José",
      place: "San Fernando, Cádiz",
      cite: "DGS 004988697 · Defunciones 1849–1854 · Img 294/1073 (#6 En 28) · ARK 33S7-9RGM-9V4C",
      img: "assets/docs/doc-1851-manuel-anino.jpg",
      url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RGM-9V4C?cc=2015325&wc=QD7V-CJP%3A377115001%2C377115002%2C377721101&i=293",
      branch: "romero",
      grade: "proven",
      peopleIds: ["L849-Y7W", "KNR4-7SG", "KNR4-7HL", "L849-Y4F"],
      whyItMatters: "Une directamente en tinta a Manuel Añino Copelo (natural de Cádiz, viudo de María Almagro) con sus padres Antonio Añino y Ana Mª Copelo («naturales de Génova, Reyno de Cerdeña»).",
      transcription: "«...Ciudad de Cadiz, de estado viudo de Maria Almagro, é hijo de Antonio Añino, jornalero, y de Ana Mª Copelo, nat.s de Genova, Reyno de Cerdeña; falleció de hidropesia de pecho; no testó. S.n Fern.do y veinte y ocho de Febrero de mil ochocientos cincuenta y uno.»"
    },
    {
      id: "doc-1864-sucino-lagostena",
      year: 1864,
      dateLabel: "Oct 1864",
      title: "Acta en la Huerta del Placer — Rafael Sucino y Mª Lagóstena (4 abuelos en tinta)",
      place: "San Fernando, Cádiz (Calle de Huerta del Placer)",
      cite: "DGS 004988699 · Nacimientos 1864–1866 · Img 88/988 · ARK 33SQ-GRL9-H5J",
      img: "assets/docs/doc-1864-sucino-lagostena.jpg",
      url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRL9-H5J?cc=2015325&wc=QD7V-CVM%3A377115001%2C377115002%2C377744803&i=87",
      branch: "romero",
      grade: "proven",
      peopleIds: ["LKKR-6YT", "KNR4-7MM", "K23J-KD5", "K23J-K62", "KGSB-KTJ", "KGSB-K1D"],
      whyItMatters: "Prueba en tinta a los 4 abuelos de la rama Sucino–Lagóstena: Antonio Sucino y Dolores Lanceta (ambos de El Puerto de Santa María) y Francisco Lagóstena (Génova) y Francisca Añino (San Fernando).",
      transcription: "«en la calle de Huerta del Placer... Padres: Rafael Sucino, profesión Hortelano, S.n Fern.do, Cadiz; Mª Lagostena, S.n Fern.do, Cadiz. Abuelos Paternos: Ant.o Sucino, P.to de S.ta Mª, Cadiz; Dolores Lanceta, id., id. Abuelos Maternos: Fran.co Lagostena, Genova; Fran.ca Añino, S.n Fern.do, Cadiz.»"
    },
    {
      id: "doc-1869-huerta-lagostena",
      year: 1869,
      dateLabel: "16 jul 1869",
      title: "Escritura en la Huerta del Contrabandista — Francisco Lagóstena (86 años)",
      place: "San Fernando, Cádiz (Huerta del Contrabandista ó del Redondito)",
      cite: "cc=1918906 · Protocolo 453, 1869 (Emilio Casas) · Imgs 692–693/1044 · ARK 3QS7-89W7-G2CW",
      img: "assets/docs/doc-1869-huerta-lagostena.jpg",
      url: "https://www.familysearch.org/ark:/61903/3:1:3QS7-89W7-G2CW?cc=1918906&wc=9JW3-C66%3A1047204501%2C1047204502%2C1047353701%2C1047353801&i=691",
      branch: "romero",
      grade: "proven",
      peopleIds: ["KGSB-KTJ", "KGSB-K1D"],
      whyItMatters: "Retrato vívido de Francisco Lagóstena y Arcángel a los 86 años, impedido por su avanzada edad, recibiendo al notario en la Huerta del Contrabandista ó del Redondito para vender sus vacas y bueyes.",
      transcription: "«Número doscientos diez · En la Ciudad de San Fernando á diez y seis de Julio de mil ochocientos sesenta y nueve, ante mí Don Emilio Casas y Montero... comparece en la Huerta nombrada del Contrabandista ó del Redondito... Francisco Lagostena y Arcangel, de estado casado, mayor de edad, Hortelano, el cual se halla impedido por su avanzada edad de ochenta y seis años...»."
    },
    {
      id: "doc-1881-hacienda-merida",
      year: 1881,
      dateLabel: "7 dic 1881",
      title: "Testamento en la «Hacienda de Mérida» — Don José Mérida Arriaza (padres Don Antonio y Doña Rafaela)",
      place: "San Fernando, Cádiz (Hacienda nombrada de Mérida, extramuros)",
      cite: "cc=1918906 · Protocolo 506, 1881 (Emilio Casas) · DGS 007254206, Imgs 1126–1127 · Nº 563 · ARK 3QS7-994V-JQQQ",
      img: "assets/docs/doc-1881-hacienda-merida.jpg",
      url: "https://familysearch.org/ark:/61903/3:1:3QS7-994V-JQQQ?cc=1918906&wc=9JW3-T38%3A1047204501%2C1047204502%2C1047357901%2C1047358701",
      branch: "romero",
      grade: "proven",
      peopleIds: ["KVG9-3RV", "KVG9-3RK", "KNBZ-X94"],
      whyItMatters: "Confirma en protocolo notarial a Don Antonio de Mérida y Doña Rafaela Arriaza y desvela el nombre de la finca familiar a las afueras de San Fernando: la «Hacienda nombrada de Mérida».",
      transcription: "«Número quinientos sesenta y tres · 7 Diciembre 1881... Don José Mérida Arriaza... hijo legítimo de don Antonio y doña Rafaela... estando en su domicilio en la Hacienda nombrada de Mérida extramuros de esta ciudad, por hallarse enfermo en cama, pero en su entero y cabal juicio...»"
    },
    {
      id: "doc-1885-padron-estudillo-huerta",
      year: 1885,
      dateLabel: "1885",
      title: "Padrón de San Fernando — Casa nº 22 (Diego Estudillo Ortiz, Salinero)",
      place: "San Fernando, Cádiz",
      cite: "cc=2015325 · Padrones 1885 · Img 265/368 (Casa #22) · ARK 33S7-9RPM-9JPH",
      img: "assets/docs/doc-1885-padron-estudillo-huerta.jpg",
      url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RPM-9JPH?cc=2015325&i=264",
      branch: "vidal",
      grade: "proven",
      peopleIds: ["LTRB-VG8", "M8J5-C87", "LEAD-MEH"],
      whyItMatters: "Documenta en tinta el hogar de los padres de María Estudillo Huertas (rama materna de Carmen Sánchez Estudillo): Diego Estudillo Ortiz (48, 5 dic, salinero) y María Huerta Torrejón (45, 6 mar) con tres hijos varones.",
      transcription: "«22 | Diego Estudillo Ortiz | 48 | 5 Dbre | S.n Fernando | Cadiz | Casado | Salinero | Vecino || Maria Huerta Torrejon | 45 | 6 Marzo | Id | Id | Casada | Domiciliada || Diego (26, Salinero), Joaquin (12), Alfonso (4).»"
    },
    {
      id: "doc-1889-padron-martinez-vila",
      year: 1889,
      dateLabel: "1889–1890",
      title: "Padrón Pago Albuera — Hogar de Ciriaco Martínez Mérida y Ángeles Vila Bernal (9 personas)",
      place: "San Fernando, Cádiz (Pago Albuera)",
      cite: "DGS 004988688 · Padrones 1889–1890 · Img 490/930 · ARK 33SQ-GRGG-SWXY",
      img: "assets/docs/doc-1889-padron-martinez-vila.jpg",
      url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRGG-SWXY?view=explore",
      branch: "romero",
      grade: "proven",
      peopleIds: ["LZD2-5N4", "L26D-VRV", "L26D-V1W"],
      whyItMatters: "Desbloquea en tinta a los padres de Ana Martínez Vila (Gen 6) con fechas exactas de nacimiento para los 9 miembros de la familia en el Pago Albuera (el mismo pago donde vivía Dolores Bernal Marín).",
      transcription: "«Ciriaco Martínez Mérida | 52 | 7 Junio 1837 | S. Fernando | Hortelano || Angeles Vila Bernal | 40 | 1 Abril 1849 || Hijos: Fernanda (1870), Ana Martínez Vila (17, 5 Agosto 1872, S.), Ángel (1875), Juana (1877, S.), Joaquina (1880), Santiago (1883), Carmen (1885).»"
    },
    {
      id: "doc-1889-padron-rafaela-cantos",
      year: 1889,
      dateLabel: "1889",
      title: "Padrón de San Fernando — Calle Amargura nº 6 (Rafaela Canto Carmona, viuda)",
      place: "San Fernando, Cádiz (3er distrito · Calle Amargura nº 6)",
      cite: "DGS 004988687 · Padrón 1889 · Img 906/985 · ARK KNLS-MWW / 33SQ-GRLT-NKZ",
      img: "assets/docs/doc-1889-padron-rafaela-cantos.jpg",
      url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRLT-NKZ?cc=2015325",
      branch: "vidal",
      grade: "proven",
      peopleIds: ["LLS3-CMR", "P4WP-P3B", "LEAD-ASC"],
      whyItMatters: "Prueba que Rafaela Cantos Carmona (~1844, San Fernando) ya estaba viuda de Antonio Sánchez del Río en 1889 y vivía en Calle Amargura nº 6 con tres hermanos jornaleros de Antonio Sánchez Cantos (Salvador, Esteban y Manuel).",
      transcription: "«6 | Rafaela Canto Carmona | 45 | S. Fernando | Cadiz | Viuda | vecina | N. || Salvador Sanchez Canto | 22 | Soltero | Jornalero || Esteban Sanchez Canto | 20 | Jornalero || Manuel Sanchez Canto | 16 | Jornalero.»"
    },
    {
      id: "doc-1894-padron-rodriguez-la",
      year: 1894,
      dateLabel: "1894",
      title: "Padrón de San Fernando — Casa nº 9 (Francisco Rodríguez Fernández y María La Brenes)",
      place: "San Fernando, Cádiz (Casa nº 9)",
      cite: "DGS 004988689 · Padrón 1894 · Img 168/973 (nº 16560–16564) · ARK KNL3-CWQ / 33SQ-GRG2-9QD3",
      img: "assets/docs/doc-1894-padron-rodriguez-la.jpg",
      url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRG2-9QD3?cc=2015325",
      branch: "roncero",
      grade: "probable",
      peopleIds: ["P71G-YT3", "P71P-44D", "P71J-LH5"],
      whyItMatters: "Primer manuscrito primario que ancla en tinta a Francisco Rodríguez Fernández (Sin acta directa aún en la línea familiar archivo): jornalero alfabetizado natural de San Fernando con María La Brenes y sus hijos Manuel (9), Gerónima (7) y Rosario (6).",
      transcription: "«16560 | 9 | Francisco Rodríguez Fernández | 36 | S. Fernando | Cadiz | Casado | Jornalero | Vecino | Si || María La Brenes | 34 | No || Manuel (9, Si), Geronima (7, No), Rosario Rodríguez La (6, No).»"
    },
    {
      id: "doc-1894-padron-sanchez-estudillo",
      year: 1894,
      dateLabel: "1894",
      title: "Padrón de San Fernando — Casa nº 20 (Antonio Sánchez Cantos, Zapatero)",
      place: "San Fernando, Cádiz (Casa nº 20 → C/ Real nº [255|235] en 1895)",
      cite: "DGS 004988689 · Padrón 1894 · Img 499/973 (nº 7378–7403) · ARK KNL3-VL2 / 33S7-9RG2-YHB",
      img: "assets/docs/doc-1894-padron-sanchez-estudillo.jpg",
      url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RG2-YHB?cc=2015325",
      branch: "vidal",
      grade: "proven",
      peopleIds: ["LEAD-ASC", "LEAD-MEH", "P71G-PMX"],
      whyItMatters: "Documenta en tinta el hogar de los padres candidatos de Carmen Sánchez Estudillo: Antonio Sánchez Cantos (30, Zapatero, alfabetizado) y María Estudillo Huerta (28) con sus 4 hijos y la nota marginal de su mudanza a Calle Real en 1895.",
      transcription: "«7378 | 20 | Antonio Sánchez Cantos | 30 | S. Fernando | Casado | Zapatero | S. | 95 - Mudó á Real n.º [255|235] || María Estudillo Huerta | 28 | Su casa || Antonio (7), José (5), Diego (3), M.ª del Carmen Sánchez Estudillo (1).»"
    },
    {
      id: "doc-1894-vidal-teran",
      year: 1894,
      dateLabel: "1894",
      title: "Padrón Casa nº 255 — Ramón Vidal Venso y Ana Terán Estudillo (20 años en San Fernando)",
      place: "San Fernando, Cádiz (Casa nº 255)",
      cite: "DGS 004988689 · Padrón 1894 · Img 398/973 (nº 23110–23112) · ARK KNL3-N93 / 33SQ-GRG2-939N",
      img: "assets/docs/doc-1894-vidal-teran.jpg",
      url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRG2-939N?view=index&personArk=%2Fark%3A%2F61903%2F1%3A1%3AKNL3-N93",
      branch: "vidal",
      grade: "proven",
      peopleIds: ["GWJB-MYX", "P71J-V39", "COL-ENC-1879"],
      whyItMatters: "Confirma los 20 años exactos de residencia de Ana Terán Estudillo en San Fernando (llegada desde Medina Sidonia hacia 1874) y acota su boda con Ramón Vidal Benzo entre 1874 y 1880.",
      transcription: "«23110 | 255 | Ramon Vidal Venso | 46 | San Fernando | Casado | Jornalero || Ana Teran Estudillo | 37 | Medina | 20 años res. || Encarnacion Vidal Teran | 13 | San Fernando.»"
    },
    {
      id: "doc-1899-laa-baronil",
      year: 1899,
      dateLabel: "1899",
      title: "Padrón Extramuros Sur (Salina Tres Amigos) — José María Laá Baronil",
      place: "San Fernando, Cádiz (Extramuros Sur · Salina Tres Amigos)",
      cite: "cc=2015325 · Padrones 1899 · Img 76/357 · ARK 33S7-9RG2-R6D",
      img: "assets/docs/doc-1899-laa-baronil.jpg",
      url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RG2-R6D?cc=2015325&wc=QD7V-CJL%3A377115001%2C377115002%2C377619001&i=75",
      branch: "roncero",
      grade: "probable",
      peopleIds: ["COL-JMLB-1832", "SF-SLB", "GWJN-MF7", "GWJN-S37"],
      whyItMatters: "Revela la grafía original «Laá Baronil» (misindexada como «Dáá») y sitúa a la familia junto a la Salina Tres Amigos con un hijo llamado Antonio Laá en honor al abuelo Antonio Las.",
      transcription: "«José Mª Laá Baronil | 67 | S.n Fernando | Cadiz | Casado | Jornalero | Vecino || Patrocinio Castañeda Dominguez | 58 || Antonio Laá Castañeda | 40 | Viudo | Jornalero.»"
    },
    {
      id: "doc-1885-rodriguez-la",
      year: 1885,
      dateLabel: "1885–1886",
      title: "Padrón de San Fernando — Casa nº 3 y 4 (padres de María Lá Brenes)",
      place: "San Fernando, Cádiz",
      cite: "DGS 004988687 · Padrón 1885–86 · Folio 92, Img 489/985 · ARK KNL9-J6Y",
      img: "assets/docs/doc-1885-padron-rodriguez-la.jpg",
      url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RLT-6YY?view=explore&cc=2015325",
      branch: "roncero",
      grade: "probable",
      peopleIds: ["P71G-YT3", "P71P-44D", "SF-SLB", "SF-GBB", "COL-MRL-1885"],
      whyItMatters: "Descubrió una generación entera nueva (Gen 6): Francisco Rodríguez Fernández y María Lá Brenes vivían recién casados en la misma Casa nº 3 y 4 que Santiago Lá Baronil y Gerónima Brenes Barea.",
      transcription: "«Casa 3 y 4: Fran.co Rodríguez Fernández, 27, S. Fernando, Casado, Jornalero, Si · María Lá Brenes, 25, Casada, Si · Manuel Rodríguez Lá, 2 meses» (inmediatamente debajo de Santiago Lá Baronil, 50, y Gerónima Brenes Barea, 44)."
    },
    {
      id: "doc-1904-vidal-teran",
      year: 1904,
      dateLabel: "1904",
      title: "Padrón de San Fernando — Calle Constitución nº 260 («Belizón» y Medina)",
      place: "San Fernando, Cádiz",
      cite: "DGS 004988692 · Caja 104 · Img 549/981 · ARK KNL7-VKK / KNL7-VKL",
      img: "assets/docs/doc-1904-padron-vidal-teran.jpg",
      url: "https://www.familysearch.org/ark:/61903/3:1:33SQ-GRGV-S9R4?view=index&cc=2015325&lang=fr",
      branch: "vidal",
      grade: "probable",
      peopleIds: ["GWJB-MYX", "P71J-V39", "P71J-8NC"],
      whyItMatters: "Confirma que Ana Terán Estudillo nació en Medina Sidonia (30 años de residencia en San Fernando), el oficio Barquero de padre e hijo, y la curiosa mutación de «Benzo» a «Belizón» en la tinta.",
      transcription: "«Calle Constitución #260: Ramón Vidal Belizón, 58, S. Fernando, Barquero, no · Ana Terán Estudillo, 41, Medina, 30 años res., no · Juan Vidal Terán, 20, S. Fernando, Soltero, Barquero»."
    },
    {
      id: "doc-1914-antonio-teran",
      year: 1914,
      dateLabel: "1914–1919",
      title: "Padrón Casa nº 8 — Antonio Terán Estudillo (hermano de Ana e Isabel, de Medina Sidonia)",
      place: "San Fernando, Cádiz (Casa nº 8)",
      cite: "DGS 004988694 · Padrón 1914–1919 · Img 344/1050 · ARK KNLW-GL8 / 33S7-9RGQ-SS2X",
      img: "assets/docs/doc-1914-antonio-teran.jpg",
      url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RGQ-SS2X?view=index&personArk=%2Fark%3A%2F61903%2F1%3A1%3AKNLW-GL8",
      branch: "vidal",
      grade: "probable",
      peopleIds: ["COL-ANT-1862", "P71J-V39"],
      whyItMatters: "Documenta en tinta al hermano varón de Ana e Isabel Terán Estudillo (54 años, natural de Medina Sidonia), casado con María Román Pérez y trasladado a San Fernando hacia 1905–1910.",
      transcription: "«8 | Ant.o Teran Estudillo | 54 | Medina | Cadiz | [?Jornalero] | 9 años res. || Maria Roman Perez | 46 | Medina || Diego (18) e Isabel Teran Roman (17), nacidos en Medina.»"
    },
    {
      id: "doc-1914-vidal-sanchez",
      year: 1914,
      dateLabel: "1914",
      title: "Padrón de San Fernando — Carmen Sánchez Estudillo y Encarnación",
      place: "San Fernando, Cádiz",
      cite: "DGS 004988694 · Padrón 1914–19 · Folio 7, Img 363/1050 · ARK KNLW-PZC",
      img: "assets/docs/doc-1914-padron-vidal-sanchez.jpg",
      url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RGQ-SS59?view=index&lang=fr",
      branch: "vidal",
      grade: "probable",
      peopleIds: ["P71J-8NC", "P71G-PMX", "COL-ENC-1914"],
      whyItMatters: "Confirmó el nombre de Carmen Sánchez Estudillo y descubrió a Encarnación Vidal Sánchez (n. 1 abr 1914), hermana mayor de José Vidal Sánchez.",
      transcription: "«Juan Vidal Terán, 28, S. Fdo, Barquero, si|si · Carmen Sánchez Estudillo, 25, S. Fdo, no|no · Encarnación Vidal Sánchez, nacida 1º Abril 914»."
    },
    {
      id: "doc-1841-encarnacion",
      year: 1841,
      dateLabel: "7 sep 1841",
      title: "Defunción civil de D.ª Mª de la Encarnación García (prueba Gen 8)",
      place: "San Fernando, Cádiz (Calle de Vidal nº 19)",
      cite: "DGS 004988695 · Estado civil 1838–44 · Img 223/1011 · Núm.º 166 · ARK 33S7-9RLT-JKK",
      img: "assets/docs/doc-1841-encarnacion-garcia.jpg",
      url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RLT-JKK?cat=koha%3A1123338&view=fullText&lang=fr&groupId=M94X-QQC",
      branch: "vidal",
      grade: "proven",
      peopleIds: ["GQTR-8XL", "GWJY-51Y", "GWJY-TJW", "COL-JMB-1803"],
      whyItMatters: "Prueba directamente en tinta la Generación 8 de la rama Vidal/Benzo: D. Simón García (campo) y D.ª Gertrudis Aguilar, ambos naturales de Morón de la Frontera. Firmada por su hijo José M.ª Benzo.",
      transcription: "«Núm.º 166 · S. Fern.do 7 de Setbre de 1841 hoy ha muerto D.ª M.ª de la Encarnación García, nat.l de Morón, edad 62 a.s, estado Casada, su enfermedad una pneumonitis, no testó, vivía Calle de Vidal n.º 19, se ha enterrado en el cementerio rural · Padres: D. Simón García, nat.l de Morón, ejercicio del campo, y D.ª Gertrudis Aguilar nat.l de Morón · [Firma:] José M.ª Benzo»."
    },
    {
      id: "doc-1904-romero-sucino",
      year: 1904,
      dateLabel: "1904",
      title: "Padrón de San Fernando — Casas #177 y #178 (vecinos Romero y Sucino)",
      place: "San Fernando, Cádiz",
      cite: "DGS 004988691 · Padrón 1904 · Img 374/911 · ARK 33S7-9RL1-6VN",
      img: "assets/docs/doc-1904-romero-sucino.jpg",
      url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RL1-6VN?view=index&cc=2015325&lang=fr",
      branch: "romero",
      grade: "lead",
      peopleIds: ["ORAL-RR", "ORAL-AS", "LEAD-PRM", "LEAD-MBM", "KHCB-M2P", "LZD2-5N4"],
      whyItMatters: "Captura icónica: en la Casa #177 vive la familia Sucino–Martínez (Ángeles, 6 años) y justo debajo, en la Casa #178, la familia Romero–Bernal (Rafael, 7 años, n. marzo 1897).",
      transcription: "«Casa #177: Juan Sucino Lagóstena (44, S. Fernando, Jornalero) · Ana Martínez Vila (30) · Ángeles Sucino Martínez (6, 1898) y 5 hermanos · Casa #178: Pedro Romero Macin[e|s] (54, Chiclana, Jornalero) · María Bernal Marín (46, S. Fernando) · Rafael Romero Bernal (7, Marzo 1897) y 6 hermanos»."
    },
    {
      id: "doc-1919-munoz-ramos",
      year: 1919,
      dateLabel: "1919–1924",
      title: "Padrón de San Fernando — Calle Constitución nº 302 (Muñoz / Ramos)",
      place: "San Fernando, Cádiz",
      cite: "DGS 004988705 · Caja 107 · Img 83/965 · ARK KNL4-26L",
      img: "assets/docs/doc-1919-padron-munoz-ramos.jpg",
      url: "https://www.familysearch.org/ark:/61903/3:1:33S7-9RG1-CW8?view=explore&action=view&lang=en&groupId=TH-1951-23187-19691-36",
      branch: "munoz",
      grade: "probable",
      peopleIds: ["ORAL-MM", "ORAL-LR", "COL-ISA-MUN"],
      whyItMatters: "Localizó el hogar de los bisabuelos Muñoz–Ramos: coincide el oficio de Barbero, Leonor Ramos (Chiclana) y la hermana mayor Isabel (3 años, Chiclana), anotado en tinta como «Pascual Muñoz».",
      transcription: "«Calle Constitución #302: Pascual Muñoz, 30, S. Fern.do, Casado, Barbero, No/No · Leonor Ramos, 35, Chiclana, s/c, No/No · Isabel Muñoz, 3, Chiclana»."
    }
  ],

  // Animated migration map coordinates (mapped cleanly to our stylized Iberia + Liguria SVG projection)
  migrations: [
    { year: 1672, from: "Cortes de la Frontera (Málaga)", to: "Alcalá de los Gazules", x1: 322, y1: 392, x2: 274, y2: 392, branch: "romero", label: "Cristóbal Almagro (1672, Gen 11) y Simón García Almagro (1702) — Cortes de la Frontera → Alcalá de los Gazules (boda 1756)" },
    { year: 1715, from: "Génova (Liguria, Italia)", to: "San Fernando", x1: 806, y1: 114, x2: 218, y2: 384, branch: "romero", label: "Linaje genovés #1: Giuseppe Agnino (1715) y Antonio Añino Marcenaro (República de Génova → Isla de León, Testamento 1791)" },
    { year: 1725, from: "Jerez de la Frontera", to: "Jerez de la Frontera", x1: 235, y1: 358, x2: 235, y2: 358, branch: "roncero", label: "Sebastián Romero y Francisca García (Gen 9 probada en tinta, campiña de Jerez)" },
    { year: 1769, from: "Sanlúcar de Barrameda", to: "San Fernando", x1: 210, y1: 352, x2: 218, y2: 384, branch: "vidal", label: "D. Nicolás Benzo (Sanlúcar → Calle de Vidal nº 19, San Fernando, pintor)" },
    { year: 1770, from: "Medina Sidonia", to: "San Fernando", x1: 256, y1: 386, x2: 218, y2: 384, branch: "vidal", label: "Alonso Estudillo (Medina Sidonia → San Fernando, casado con Joaquina Bevelagua; probado en tinta en 1842)" },
    { year: 1778, from: "Morón de la Frontera", to: "San Fernando", x1: 292, y1: 326, x2: 218, y2: 384, branch: "vidal", label: "D.ª Mª de la Encarnación García Aguilar (Morón → San Fernando, hija de D. Simón García y D.ª Gertrudis Aguilar)" },
    { year: 1782, from: "Gallaneto, Génova (Italia)", to: "San Fernando", x1: 814, y1: 118, x2: 218, y2: 384, branch: "romero", label: "Linaje genovés #2: Francisco Lagóstena Migliona (Gallaneto, Génova → Huerta del Contrabandista, San Fernando)" },
    { year: 1783, from: "Sanvianzo, Génova (Italia)", to: "San Fernando", x1: 822, y1: 122, x2: 218, y2: 384, branch: "romero", label: "Linaje genovés #3: Lorenzo Marín (Sanvianzo, Génova → San Fernando, probado en boda de 1843)" },
    { year: 1785, from: "Santiponce (Sevilla)", to: "San Fernando", x1: 248, y1: 304, x2: 218, y2: 384, branch: "romero", label: "Francisco Bernal García (Soldado de Dragones, Santiponce → San Fernando; antepasado por partida doble / colapso de pedigrí)" },
    { year: 1788, from: "Madrid", to: "San Fernando", x1: 355, y1: 178, x2: 218, y2: 384, branch: "vidal", label: "Francisco Vidal (Villa y Corte de Madrid → Calafate en el Arsenal de la Carraca)" },
    { year: 1790, from: "San Giorgio di Bavari, Génova", to: "San Fernando", x1: 828, y1: 114, x2: 218, y2: 384, branch: "romero", label: "Linaje genovés #4: Giuseppe Villa / José Vila (San Giorgio di Bavari, Génova → San Fernando, probado en acta de 1843)" },
    { year: 1790, from: "Málaga", to: "San Fernando", x1: 368, y1: 388, x2: 218, y2: 384, branch: "romero", label: "María Dolores Lanzetas (Málaga → San Fernando, esposa del genovés Lorenzo Marín)" },
    { year: 1791, from: "Valcarca, Huesca (Aragón)", to: "San Fernando", x1: 455, y1: 138, x2: 218, y2: 384, branch: "roncero", label: "Antonio Las Roeyal (Valcarca, Huesca → San Fernando · origen aragonés del apellido «Laá / Lá / Laz»)" },
    { year: 1791, from: "Conil y Puerto Real", to: "San Fernando", x1: 238, y1: 407, x2: 218, y2: 384, branch: "roncero", label: "Miguel Brenes (Conil) y Juan Brenes Tocino (Puerto Real → San Fernando, probado en defunción de 1850)" },
    { year: 1793, from: "Campoo de Suso (Cantabria)", to: "San Fernando", x1: 315, y1: 118, x2: 218, y2: 384, branch: "romero", label: "Migración montañesa: Ciriaco Martínez Rodríguez (Soto, Hermandad de Campoo de Suso, Cantabria → San Fernando)" },
    { year: 1802, from: "El Puerto de Santa María", to: "San Fernando", x1: 218, y1: 369, x2: 218, y2: 384, branch: "romero", label: "Antonio Sucino Marín y Mª Dolores Lanceta Moreno (El Puerto de Santa María → San Fernando, probados en acta de 1864)" },
    { year: 1849, from: "Los Barrios", to: "Jerez de la Frontera", x1: 274, y1: 405, x2: 235, y2: 358, branch: "roncero", label: "Francisco Roncero Ortega (Los Barrios → Jerez de la Frontera → San Fernando)" },
    { year: 1860, from: "Chiclana de la Frontera", to: "San Fernando", x1: 229, y1: 396, x2: 218, y2: 384, branch: "romero", label: "Pedro Romero Macine (Chiclana → San Fernando hacia 1860 con ~10 años; 44 años residente en 1904)" },
    { year: 1874, from: "Medina Sidonia", to: "San Fernando", x1: 256, y1: 386, x2: 218, y2: 384, branch: "vidal", label: "Ana, Isabel y Antonio Terán Estudillo (Medina Sidonia → San Fernando; Ana con 20 años de residencia en 1894)" },
    { year: 1881, from: "Jerez de la Frontera", to: "San Fernando", x1: 235, y1: 358, x2: 218, y2: 384, branch: "roncero", label: "Francisco Roncero y Concepción Rodríguez Pastoriza se instalan en Calle Real nº 1" },
    { year: 1885, from: "San Fernando", to: "Sevilla", x1: 218, y1: 384, x2: 252, y2: 308, branch: "vidal", label: "Juana Vidal Benzo († 15 mar 1885, Hospital Central de la Sangre, Sevilla)" },
    { year: 1919, from: "Chiclana de la Frontera", to: "San Fernando", x1: 229, y1: 396, x2: 218, y2: 384, branch: "munoz", label: "Leonor Ramos y Manuel/Pascual Muñoz (Barbero) en Calle Constitución nº 302" },
    { year: 1926, from: "Chiclana de la Frontera", to: "Cádiz", x1: 229, y1: 396, x2: 204, y2: 382, branch: "munoz", label: "Manuela Muñoz Ramos (n. Chiclana 1926 · † Cádiz 2005)" },
    { year: 2004, from: "San Fernando", to: "Puerto Real", x1: 218, y1: 384, x2: 226, y2: 374, branch: "roncero", label: "Francisco de Paula Roncero Rodríguez (San Fernando → Puerto Real)" }
  ],

  // Narrative book chapters for the Story ("Historia") view — pure historical chronicle (41 primary manuscripts, 1687–1924)
  chapters: [
    {
      num: "Prólogo",
      title: "Todos los caminos desembocaron en la Isla de León",
      span: "1665 – 2020",
      branch: "vidal",
      docId: "doc-1687-boda-roque-mantilla",
      paragraphs: [
        "Si observas esta historia familiar con perspectiva, lo que más asombra no es solo que casi todas las ramas acaben echando raíces en San Fernando, sino desde cuántos rincones de Europa y de España tuvieron que viajar tus antepasados para coincidir en la misma isla gaditana. A través de 41 manuscritos originales leídos directamente en tinta (1687–1924), el rastro documental dibuja un mapa fascinante: cuatro linajes distintos llegados desde las aldeas de la República de Génova (Sestri Ponente, Gallaneto, Sanvianzo y San Giorgio di Bavari), una migración montañesa desde las montañas de Cantabria y Burgos documentada en ocho partidas originales desde el siglo XVII (1687–1793 en Soto, Morancas, Ormas y Villanueva de Carrales), un antepasado aragonés venido desde Valcarca (Huesca), un calafate natural de la Villa y Corte de Madrid, un soldado de caballería de Dragones nacido junto a Itálica en Santiponce, y generaciones de familias andaluzas procedentes de Jerez, Sanlúcar, Morón, Medina Sidonia, Chiclana, Conil, Puerto Real, El Puerto de Santa María, Los Barrios, Málaga y Cortes de la Frontera.",
        "Cada capítulo distingue con honestidad entre lo que ya consta en partidas originales —bautismos, bodas, defunciones, padrones municipales, matrículas de extranjeros y protocolos notariales— y los enlaces que siguen abiertos como pistas a la espera de los certificados literales del siglo XX ya solicitados a los Registros Civiles."
      ]
    },
    {
      num: "Capítulo I",
      title: "Astilleros, salinas y zapateros: los Vidal, Benzo, Terán y Estudillo",
      span: "1750 – 1990",
      branch: "vidal",
      docId: "doc-1841-encarnacion",
      paragraphs: [
        "La rama paterna respira mar, astilleros y salinas. En la Calle de Vidal nº 19 de San Fernando vivieron a comienzos del siglo XIX el pintor sanluqueño D. Nicolás Benzo (~1769–1843) y la moronense D.ª María de la Encarnación García Aguilar (~1779–1841), padres de nueve hijos. La defunción original de Encarnación (1841) dejó constancia en tinta de sus padres —D. Simón García, del campo, y D.ª Gertrudis Aguilar, ambos de Morón de la Frontera—, mientras que la defunción de Nicolás (1843, firmada por su hijo Luis) abrió una gran incógnita histórica al nombrar como padres a D. Antonio Benzo y D.ª Dolores Sánchez, de Sanlúcar de Barrameda, frente a la vieja hipótesis de Savona (Italia).",
        "Desde Madrid llegó Francisco Vidal (n. ~1788), documentado como Calafate en el Arsenal de la Carraca (1846), Propietario (1848) y Albañil (1852). Un protocolo notarial de 1814 ante el escribano mayor de la Real Armada conserva la pista de un Don Francisco Vidal, casado, y su hermano Manuel Vidal, que otorgan poder como únicos herederos de su difunto padre D. Antonio Vidal para reclamar 500 pesos fuertes sobre una casa en la madrileña Calle de la Cruz Verde. Su hijo Juan Vidal Soler casó en abril de 1846 con Margarita Benzo García, pero murió muy joven de tisis pulmonar en 1851 en el Patio de Picolo.",
        "Su hijo Ramón Francisco Vidal Benzo (n. 1848, barquero y jornalero) casó entre 1874 y 1880 con Ana Terán Estudillo, llegada hacia 1874 desde Medina Sidonia (donde también nacieron sus hermanos Isabel y Antonio Terán Estudillo; ya viuda, Ana vivía en Calle Alcedo nº 9, a cuatro portales de su hermana Isabel en Alcedo nº 1). Su hijo Juan Vidal Terán (n. 1884, barquero, que aprendió a leer ya adulto) casó con Carmen Sánchez Estudillo y fueron padres de Encarnación (1914) y José Vidal Sánchez (1919–1990). Por el lado materno de Carmen, los padrones manuscritos retratan al zapatero alfabetizado Antonio Sánchez Cantos (Casa nº 20 en 1894, mudado a Calle Real en 1895), a su madre viuda Rafaela Cantos Carmona (Calle Amargura nº 6 en 1889), al salinero Diego Estudillo Ortiz (Casa nº 22 en 1885) y, en tinta de 1842, a Alonso Estudillo —también natural de Medina Sidonia— casado con Joaquina Bevelagua (del italiano Bevilacqua)."
      ]
    },
    {
      num: "Capítulo II",
      title: "De la campiña de Jerez, Gibraltar y los Pirineos de Huesca a la Isla: Roncero, Pastoriza y Laá",
      span: "1725 – 2004",
      branch: "roncero",
      docId: "doc-1841-sebastiana",
      paragraphs: [
        "El rastro directo más antiguo verificado por acta original nos lleva a la campiña de Jerez de la Frontera hacia 1725: allí nacieron Sebastián Romero y Francisca García, trabajadores del campo cuya hija Sebastiana Romero García vivió cerca de noventa años (1751–1841) en la Calle de la Merced nº 20. Sus descendientes enlazaron con Domingo Pastoriza y Luisa Guisado, ambos naturales también de Jerez de la Frontera según sus actas originales de 1846 y 1852.",
        "Su nieta María de la Concepción Rodríguez Pastoriza casó con Francisco Roncero Ortega (n. 12/13 dic 1849 en Los Barrios, localidad donde los Roncero formaron un histórico linaje tras el éxodo de Gibraltar de 1704). Instalados en la Calle Real nº 1 de San Fernando como familia de empleados alfabetizados, fueron padres de Francisco, Luisa, Romualdo (n. 22 may 1881) y Concepción — y el padrón de 1899 desveló que el pequeño Rafael (1898) era en realidad su nieto, hijo de Luisa.",
        "Romualdo Roncero Rodríguez casó con Rosario Rodríguez Lá, hija del jornalero alfabetizado Francisco Rodríguez Fernández y de María Lá Brenes (retratados en los padrones de 1885–86 y 1894). Tras el rarísimo apellido «Lá / Laz / Laá» latía una historia doble: por línea paterna vino desde Valcarca (municipio de Binaced, Huesca, Aragón) con Antonio Las Roeyal (1791), cuyos hijos Santiago, José María y Cristóbal Laá Baronil trabajaron junto a la Salina Tres Amigos en Extramuros Sur; por línea materna, la defunción original de 1850 de Juan Brenes Tocino confirmó sus raíces en Puerto Real y Conil de la Frontera."
      ]
    },
    {
      num: "Capítulo III",
      title: "El barbero de la Calle Constitución: los Muñoz y los Ramos",
      span: "~1884 – 2005",
      branch: "munoz",
      docId: "doc-1919-munoz-ramos",
      paragraphs: [
        "Esta es la rama que mejor demuestra el valor de escuchar primero a la memoria familiar. Partiendo únicamente de lo que recordaba la familia —Manuel Muñoz, barbero fallecido antes de 1956, y Leonor Ramos, fallecida hacia 1972, padres de Manuela Muñoz Ramos (Chiclana, 1926 – Cádiz, 2005) y de su hermana mayor Isabel—, los padrones manuscritos de San Fernando de 1919–1924 revelaron su hogar exacto en la Calle Constitución nº 302.",
        "En aquel folio constan el oficio de barbero, Leonor Ramos (35 años, natural de Chiclana) y la pequeña Isabel (3 años, nacida en Chiclana), figurando el padre escrito como «Pascual Muñoz» (posible nombre compuesto o lapsus del empadronador). El certificado literal de nacimiento de Manuela (1926) ya solicitado al Registro Civil de Chiclana será la llave que abra sus generaciones anteriores hacia el siglo XIX."
      ]
    },
    {
      num: "Capítulo IV",
      title: "Cuatro linajes genoveses, un montañés cántabro y un colapso de pedigrí: Romero, Sucino y Bernal",
      span: "1672 – 2020",
      branch: "romero",
      docId: "doc-1844-matricula-jose-vila",
      paragraphs: [
        "El universo hortelano de los pagos rurales de San Fernando guarda las historias más sorprendentes. En el padrón de 1904 vivían literalmente puerta con puerta el hortelano Juan Antonio Sucino Lagóstena y Ana Martínez Vila con su hija Ángeles (6 años, Casa nº 177) y Pedro Romero Macine —llegado niño desde Chiclana hacia 1860— junto a María Bernal Marín y sus siete hijos, entre ellos Rafael Romero Bernal (7 años, Casa nº 178).",
        "Al remontar los siglos —pendiente de que el literal de 1928 de María del Carmen Romero Sucino confirme formalmente el enlace generacional— emerge una epopeya mediterránea y peninsular: en 1791, bajo el sello real de Carlos IV, el genovés Antonio Añino dictaba testamento enfermo en cama firmando «Antonio Agnino» y nombrando a sus padres Josef y María Marcenara; en 1843 y 1869, su yerno Francisco Lagóstena, natural de Gallaneto (Génova), recibía al notario a los 86 años en su Huerta del Contrabandista ó del Redondito; en 1864, Rafael Sucino y María Lagóstena criaban a sus hijos en la Huerta del Placer enlazando con los Sucino y Lanceta de El Puerto de Santa María; y los libros parroquiales de la Iglesia Mayor y Alcalá de los Gazules (1756) sostienen la línea Almagro hasta Cortes de la Frontera en 1672 (Generación 11).",
        "Por el lado de Ana Martínez Vila (Pago Albenda), ocho partidas parroquiales consecutivas de San Martín de Soto (1687, 1692, 1697, 1723, 1730, 1757, 1781 y 1793) certifican en tinta la migración montañesa de Ciriaco Martínez Rodríguez desde la Hermandad de Campoo de Suso —con raíces en Villanueva de Carrales (Burgos), Ormas, Morancas y Soto que atraviesan todo el siglo XVIII hasta la velación del 20 de julio de 1687 y dos bautismos de 1692 y 1697, uniendo a los ocho bisabuelos solariegos de 1665–1670: Francisco Rodríguez Cabanzón «mayor en días», Doña María de Terán, Roque Mantilla (de Soto), Doña María Ana Mantilla y García (natural de Morancas), Juan Mantilla, Isabel Carrera García, Lucas Gutiérrez Carrera y María Ibáñez— y su enlace en Cádiz con Fernanda Mérida Arriaza (de la familia que dio nombre a la Hacienda de Mérida extramuros de San Fernando, documentada en 1881). Y en paralelo, el hortelano genovés José Vila (Giuseppe Villa, natural de San Giorgio di Bavari, Génova) llegó hacia 1810–1811 en pleno Sitio de Cádiz, declaró hacia 1844 en su Matrícula de Extranjero su voluntad de «continuar bajo el pabellón de su nación» (el Reino de Cerdeña) y murió en 1850 en el Patio de Cambiazo. Por último, dos manuscritos de 1843 revelaron a Lorenzo Marín (de Sanvianzo, Génova) y María Lanzeta (de Málaga), y destaparon un fascinante colapso de pedigrí: tanto Joaquín Bernal Ruiz como Ana Bernal Ruiz eran hermanos, hijos del mismo Soldado de Dragones nacido en Santiponce (Sevilla), Francisco Bernal, y de Micaela Ruiz."
      ]
    }
  ]
};
