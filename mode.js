// Configuración de efectos por modo
const cameraModes = {
  normal: { filter: 'none', label: 'Normal' },
  retrato: { filter: 'blur(1.5px) brightness(1.2)', label: 'Retrato' },
  noche: { filter: 'brightness(1.5) contrast(1.2)', label: 'Modo Noche' },
  macro: { filter: 'contrast(1.4) saturate(1.5)', label: 'Macro' },
  comida: { filter: 'saturate(1.8) contrast(1.1)', label: 'Comida' },
  deporte: { filter: 'contrast(1.5) brightness(1.1)', label: 'Deporte' },
};
