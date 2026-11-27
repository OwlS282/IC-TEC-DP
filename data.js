// estado: "aprobado" (nota >= 70) | "en curso" (2026-S2, nota aún en 0) | "pendiente"
// nota: null si el curso no se ha llevado
// SE1200 (Actividad deportiva I) tiene como nombre equivalente Fútbol I (SE1221)
const cursos = [
  // SEMESTRE 0
  { codigo:"CI0200", nombre:"Examen diagnóstico", bloque:0, requisitos:[], correquisitos:[], creditos:0, horas:0, nota:95, periodo:"2026-S1", estado:"aprobado" },
  { codigo:"CI0202", nombre:"Inglés básico", bloque:0, requisitos:[], correquisitos:[], creditos:2, horas:3, nota:95, periodo:"2026-S1", estado:"aprobado" },
  { codigo:"MA0101", nombre:"Matemática general", bloque:0, requisitos:[], correquisitos:[], creditos:2, horas:5, nota:70, periodo:"2026-S1", estado:"aprobado" },

  // SEMESTRE 1
  { codigo:"CI1106", nombre:"Comunicación escrita", bloque:1, requisitos:[], correquisitos:[], creditos:2, horas:6, nota:100, periodo:"2026-S1", estado:"aprobado" },
  { codigo:"IC1400", nombre:"Fundamentos de organización de computadoras", bloque:1, requisitos:[], correquisitos:["MA1403"], creditos:3, horas:9, nota:0, periodo:"2026-S2", estado:"en curso" },
  { codigo:"IC1802", nombre:"Introducción a la programación", bloque:1, requisitos:[], correquisitos:[], creditos:3, horas:4, nota:70, periodo:"2026-S1", estado:"aprobado" },
  { codigo:"IC1803", nombre:"Taller de programación", bloque:1, requisitos:[], correquisitos:[], creditos:3, horas:4, nota:100, periodo:"2026-S1", estado:"aprobado" },
  { codigo:"MA1403", nombre:"Matemática discreta", bloque:1, requisitos:[], correquisitos:[], creditos:4, horas:4, nota:0, periodo:"2026-S2", estado:"en curso" },
  { codigo:"SE1100", nombre:"Actividad cultural I", bloque:1, requisitos:[], correquisitos:[], creditos:0, horas:2, nota:null, periodo:null, estado:"pendiente" },

  // SEMESTRE 2
  { codigo:"CI1107", nombre:"Comunicación oral", bloque:2, requisitos:["CI1106"], correquisitos:[], creditos:1, horas:3, nota:0, periodo:"2026-S2", estado:"en curso" },
  { codigo:"CI1230", nombre:"Inglés I", bloque:2, requisitos:["CI0200","CI0202"], correquisitos:[], creditos:2, horas:6, nota:0, periodo:"2026-S2", estado:"en curso" },
  { codigo:"FH1000", nombre:"Centros de formación humanística", bloque:2, requisitos:[], correquisitos:[], creditos:0, horas:2, nota:null, periodo:null, estado:"pendiente" },
  { codigo:"IC2001", nombre:"Estructuras de datos", bloque:2, requisitos:[], correquisitos:["IC2101"], creditos:4, horas:12, nota:0, periodo:"2026-S2", estado:"en curso" },
  { codigo:"IC2101", nombre:"Programación orientada a objetos", bloque:2, requisitos:["IC1802","IC1803"], correquisitos:[], creditos:3, horas:9, nota:0, periodo:"2026-S2", estado:"en curso" },
  { codigo:"IC3101", nombre:"Arquitectura de computadores", bloque:2, requisitos:["IC1400","IC1803"], correquisitos:[], creditos:4, horas:4, nota:null, periodo:null, estado:"pendiente" },
  { codigo:"MA1102", nombre:"Cálculo diferencial e integral", bloque:2, requisitos:["MA0101"], correquisitos:[], creditos:4, horas:5, nota:null, periodo:null, estado:"pendiente" },
  { codigo:"SE1200", nombre:"Actividad deportiva I", bloque:2, requisitos:[], correquisitos:[], creditos:0, horas:2, nota:100, periodo:"2026-S1", estado:"aprobado" },

  // SEMESTRE 3
  { codigo:"CI1231", nombre:"Inglés II", bloque:3, requisitos:["CI1230"], correquisitos:[], creditos:2, horas:3, nota:null, periodo:null, estado:"pendiente" },
  { codigo:"IC3002", nombre:"Análisis de algoritmos", bloque:3, requisitos:["IC2001","MA1102"], correquisitos:[], creditos:4, horas:12, nota:null, periodo:null, estado:"pendiente" },
  { codigo:"IC4301", nombre:"Bases de datos I", bloque:3, requisitos:["IC2001"], correquisitos:["MA1103"], creditos:4, horas:9, nota:null, periodo:null, estado:"pendiente" },
  { codigo:"IC5821", nombre:"Requerimientos de software", bloque:3, requisitos:[], correquisitos:["IC4301"], creditos:4, horas:12, nota:null, periodo:null, estado:"pendiente" },
  { codigo:"MA1103", nombre:"Cálculo y álgebra lineal", bloque:3, requisitos:["MA1102"], correquisitos:[], creditos:4, horas:4, nota:null, periodo:null, estado:"pendiente" },
  { codigo:"SE1400", nombre:"Actividad cultural-deportiva", bloque:3, requisitos:[], correquisitos:[], creditos:0, horas:2, nota:null, periodo:null, estado:"pendiente" },

  // SEMESTRE 4
  { codigo:"CS2101", nombre:"Ambiente humano", bloque:4, requisitos:["CI1107"], correquisitos:[], creditos:2, horas:6, nota:null, periodo:null, estado:"pendiente" },
  { codigo:"IC4302", nombre:"Bases de datos II", bloque:4, requisitos:["IC4301"], correquisitos:[], creditos:3, horas:9, nota:null, periodo:null, estado:"pendiente" },
  { codigo:"IC4700", nombre:"Lenguajes de programación", bloque:4, requisitos:["IC3002","IC3101"], correquisitos:[], creditos:4, horas:4, nota:null, periodo:null, estado:"pendiente" },
  { codigo:"IC6821", nombre:"Diseño de software", bloque:4, requisitos:["IC5821"], correquisitos:[], creditos:4, horas:12, nota:null, periodo:null, estado:"pendiente" },
  { codigo:"MA2404", nombre:"Probabilidades", bloque:4, requisitos:["MA1103"], correquisitos:[], creditos:4, horas:4, nota:null, periodo:null, estado:"pendiente" },

  // SEMESTRE 5
  { codigo:"CS3401", nombre:"Seminario de estudios filosóficos históricos", bloque:5, requisitos:["CS2101"], correquisitos:[], creditos:2, horas:3, nota:null, periodo:null, estado:"pendiente" },
  { codigo:"IC4810", nombre:"Administración de proyectos", bloque:5, requisitos:["IC5821"], correquisitos:[], creditos:4, horas:4, nota:null, periodo:null, estado:"pendiente" },
  { codigo:"IC5701", nombre:"Compiladores e intérpretes", bloque:5, requisitos:["IC4700"], correquisitos:[], creditos:4, horas:4, nota:null, periodo:null, estado:"pendiente" },
  { codigo:"IC6831", nombre:"Aseguramiento de la calidad del software", bloque:5, requisitos:["IC6821"], correquisitos:["IC4810"], creditos:3, horas:9, nota:null, periodo:null, estado:"pendiente" },
  { codigo:"MA3405", nombre:"Estadística", bloque:5, requisitos:["MA2404"], correquisitos:[], creditos:4, horas:4, nota:null, periodo:null, estado:"pendiente" },

  // SEMESTRE 6
  { codigo:"CS4402", nombre:"Seminario de estudios costarricenses", bloque:6, requisitos:["CS3401"], correquisitos:[], creditos:2, horas:3, nota:null, periodo:null, estado:"pendiente" },
  { codigo:"IC4003", nombre:"Electiva I", bloque:6, requisitos:[], correquisitos:[], creditos:3, horas:4, nota:null, periodo:null, estado:"pendiente" },
  { codigo:"IC6400", nombre:"Investigación de operaciones", bloque:6, requisitos:["MA3405"], correquisitos:[], creditos:4, horas:4, nota:null, periodo:null, estado:"pendiente" },
  { codigo:"IC6600", nombre:"Principios de sistemas operativos", bloque:6, requisitos:["IC5701"], correquisitos:[], creditos:4, horas:4, nota:null, periodo:null, estado:"pendiente" },
  { codigo:"IC7900", nombre:"Computación y sociedad", bloque:6, requisitos:["IC4810"], correquisitos:["CS4402"], creditos:2, horas:7, nota:null, periodo:null, estado:"pendiente" },
  { codigo:"IC8071", nombre:"Seguridad del software", bloque:6, requisitos:["IC4810","IC6831"], correquisitos:[], creditos:3, horas:9, nota:null, periodo:null, estado:"pendiente" },

  // SEMESTRE 7
  { codigo:"AE4208", nombre:"Desarrollo de emprendedores", bloque:7, requisitos:[], correquisitos:["IC7841"], creditos:4, horas:12, nota:null, periodo:null, estado:"pendiente" },
  { codigo:"IC5001", nombre:"Electiva II", bloque:7, requisitos:[], correquisitos:[], creditos:3, horas:4, nota:null, periodo:null, estado:"pendiente" },
  { codigo:"IC6200", nombre:"Inteligencia artificial", bloque:7, requisitos:["IC5701","IC6400"], correquisitos:[], creditos:4, horas:4, nota:null, periodo:null, estado:"pendiente" },
  { codigo:"IC7602", nombre:"Redes", bloque:7, requisitos:["IC6600"], correquisitos:[], creditos:4, horas:12, nota:null, periodo:null, estado:"pendiente" },
  { codigo:"IC7841", nombre:"Proyecto de ingeniería de software", bloque:7, requisitos:["IC4302","IC6831","IC8071"], correquisitos:[], creditos:3, horas:9, nota:null, periodo:null, estado:"pendiente" },

  // SEMESTRE 8
  { codigo:"IC8842", nombre:"Práctica profesional", bloque:8,
    requisitos:["AE4208","FH1000","IC4003","IC5001","IC6200","IC7602","IC7841","SE1100","SE1200","SE1400"],
    correquisitos:[], creditos:12, horas:40, nota:null, periodo:null, estado:"pendiente" }
];
