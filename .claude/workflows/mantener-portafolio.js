export const meta = {
  name: 'mantener-portafolio',
  description: 'Audita el portafolio (contenido, calidad, experiencia, GitHub), verifica los hallazgos y, si se pide, aplica los arreglos seguros',
  whenToUse: 'Revisión periódica del portafolio o antes de publicar cambios. args: { aplicar?: boolean, areas?: string[] }',
  phases: [
    { title: 'Auditar', detail: 'cuatro auditores en paralelo' },
    { title: 'Verificar', detail: 'un escéptico por auditor descarta falsos positivos' },
    { title: 'Informe', detail: 'síntesis priorizada' },
    { title: 'Aplicar', detail: 'solo con args.aplicar: el editor aplica lo autocorregible' },
  ],
}

// args: { aplicar?: boolean, areas?: ('contenido'|'calidad'|'experiencia'|'github')[] }
const opciones = args || {}
const aplicar = opciones.aplicar === true

const HALLAZGOS = {
  type: 'object',
  properties: {
    hallazgos: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string', description: 'identificador corto y único dentro de este auditor, p. ej. C-01' },
          severidad: { type: 'string', enum: ['alta', 'media', 'baja'] },
          archivo: { type: 'string' },
          linea: { type: 'number' },
          problema: { type: 'string' },
          evidencia: { type: 'string', description: 'cita exacta del archivo o salida del comando' },
          propuesta: { type: 'string', description: 'cambio concreto, en es y en si afecta a texto visible' },
          autoCorregible: { type: 'boolean' },
          requiereDatosDelUsuario: { type: 'boolean' },
        },
        required: ['id', 'severidad', 'archivo', 'problema', 'evidencia', 'propuesta', 'autoCorregible', 'requiereDatosDelUsuario'],
      },
    },
  },
  required: ['hallazgos'],
}

const VEREDICTOS = {
  type: 'object',
  properties: {
    veredictos: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          real: { type: 'boolean' },
          autoCorregible: { type: 'boolean', description: 'corrige el valor del auditor si se equivocó' },
          motivo: { type: 'string' },
        },
        required: ['id', 'real', 'autoCorregible', 'motivo'],
      },
    },
  },
  required: ['veredictos'],
}

const AUDITORES = [
  {
    area: 'contenido',
    agentType: 'auditor-contenido',
    prompt: 'Audita el contenido del portafolio siguiendo tus instrucciones. Usa ids C-01, C-02...',
  },
  {
    area: 'calidad',
    agentType: 'auditor-calidad',
    prompt: 'Audita la salud técnica del portafolio siguiendo tus instrucciones. Eres el único agente de esta ronda que ejecuta `npm run build`. Usa ids Q-01, Q-02...',
  },
  {
    area: 'experiencia',
    agentType: 'auditor-experiencia',
    prompt: 'Audita accesibilidad, SEO, responsive y rendimiento siguiendo tus instrucciones. NO ejecutes `npm run build`: otro agente lo está ejecutando en paralelo sobre la misma carpeta. Trabaja sobre el código fuente y, si ya existe, sobre `out/` sin regenerarlo. Usa ids X-01, X-02...',
  },
  {
    area: 'github',
    agentType: 'sincronizador-github',
    prompt: 'Compara la actividad de GitHub con el portafolio siguiendo tus instrucciones. Usa ids G-01, G-02...',
  },
]

const activos = Array.isArray(opciones.areas) && opciones.areas.length
  ? AUDITORES.filter(a => opciones.areas.includes(a.area))
  : AUDITORES
if (activos.length < AUDITORES.length) {
  log(`Áreas omitidas en esta ejecución: ${AUDITORES.filter(a => !activos.includes(a)).map(a => a.area).join(', ')}`)
}

// Auditar → verificar, por área y sin barrera: cada escéptico empieza en cuanto su auditor termina.
const porArea = await pipeline(
  activos,
  a => agent(a.prompt, { label: `auditar:${a.area}`, phase: 'Auditar', agentType: a.agentType, schema: HALLAZGOS }),
  async (resultado, a) => {
    const hallazgos = (resultado && resultado.hallazgos) || []
    if (!hallazgos.length) return { area: a.area, confirmados: [], descartados: [] }
    const v = await agent(
      `Eres un revisor escéptico del portafolio (repo actual). El auditor de "${a.area}" reportó estos hallazgos:\n\n` +
      JSON.stringify(hallazgos, null, 2) +
      `\n\nComprueba CADA uno contra el código real (lee el archivo y la línea, ejecuta el comando si hace falta). ` +
      `Marca real=false si la evidencia no coincide con el archivo, si ya está resuelto, o si es una preferencia de estilo y no un problema. ` +
      `Marca autoCorregible=false si el arreglo requiere un dato que solo el dueño del portafolio tiene o cambia el diseño visual. ` +
      `No ejecutes \`npm run build\`. Ante la duda sobre si es real, real=false.`,
      { label: `verificar:${a.area}`, phase: 'Verificar', schema: VEREDICTOS, effort: 'low' },
    )
    const porId = new Map(((v && v.veredictos) || []).map(x => [x.id, x]))
    const confirmados = [], descartados = []
    for (const h of hallazgos) {
      const ver = porId.get(h.id)
      if (!ver) { confirmados.push({ ...h, area: a.area, verificado: false }); continue }
      if (ver.real) confirmados.push({ ...h, area: a.area, verificado: true, autoCorregible: ver.autoCorregible && !h.requiereDatosDelUsuario })
      else descartados.push({ id: h.id, problema: h.problema, motivo: ver.motivo })
    }
    return { area: a.area, confirmados, descartados }
  },
)

const areas = porArea.filter(Boolean)
const fallidas = activos.filter(a => !areas.some(r => r.area === a.area)).map(a => a.area)
if (fallidas.length) log(`Sin resultado (agente fallido u omitido): ${fallidas.join(', ')}`)

if (!areas.length) {
  return { informe: null, error: `Ningún auditor devolvió resultado (${fallidas.join(', ')}). Revisa que los agentes de .claude/agents/ estén cargados en la sesión.`, areasSinResultado: fallidas }
}

const confirmados = areas.flatMap(r => r.confirmados)
const descartados = areas.flatMap(r => r.descartados)
log(`${confirmados.length} hallazgos confirmados, ${descartados.length} descartados`)

phase('Informe')
const informe = await agent(
  `Redacta en español el informe de mantenimiento del portafolio a partir de estos hallazgos verificados:\n\n` +
  JSON.stringify(confirmados, null, 2) +
  `\n\nÁreas sin resultado: ${fallidas.join(', ') || 'ninguna'}. Hallazgos descartados por el verificador: ${descartados.length}.\n\n` +
  `Formato Markdown, sin preámbulo:\n` +
  `1. Una línea de estado general.\n` +
  `2. "Arreglar ya": severidad alta, con archivo:línea y la propuesta.\n` +
  `3. "Necesito tus datos": los que requieren información del dueño (huecos [AÑADIR], proyectos nuevos de GitHub), agrupados por sección del sitio, como preguntas concretas.\n` +
  `4. "Mejoras": media y baja, agrupadas por área, una línea cada una.\n` +
  `5. "Se puede aplicar automáticamente": ids de los autoCorregibles.\n` +
  `No repitas hallazgos que digan lo mismo; fusiónalos.`,
  { label: 'informe', phase: 'Informe' },
)

let aplicacion = null
const corregibles = confirmados.filter(h => h.autoCorregible)
if (aplicar && corregibles.length) {
  phase('Aplicar')
  aplicacion = await agent(
    `Aplica estos cambios verificados al portafolio. Son solo los marcados como autocorregibles; ` +
    `si al leer el código alguno resulta necesitar un dato del dueño o una decisión de diseño, omítelo.\n\n` +
    JSON.stringify(corregibles.map(h => ({ id: h.id, archivo: h.archivo, linea: h.linea, problema: h.problema, propuesta: h.propuesta })), null, 2),
    { label: 'aplicar', phase: 'Aplicar', agentType: 'editor-portafolio' },
  )
} else if (aplicar) {
  log('Nada autocorregible que aplicar')
} else if (corregibles.length) {
  log(`${corregibles.length} cambios autocorregibles sin aplicar (ejecuta con args { aplicar: true })`)
}

return { informe, aplicacion, confirmados, descartados, areasSinResultado: fallidas }
