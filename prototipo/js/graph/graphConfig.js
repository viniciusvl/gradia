/**
 * Visual styling and nodes configuration for Vis.js
 */
// Paleta da identidade visual Gradia
export const BRAND = {
  azul: "#2B5488",
  profundo: "#254B78",
  tijolo: "#874233",
  claro: "#BBCCE6",
  verde: "#C0DBB0",
  verdeBorda: "#5E8F4F",
  tinta: "#1F2937",
  cinza: "#6B7280"
};

export function getNodeVisualProps(subject, state) {
  // Disponível: Azul Claro com borda Azul Gradia
  let bgColor = BRAND.claro;
  let borderColor = BRAND.azul;
  let textColor = BRAND.tinta;
  let dashes = false;
  let statusIcon = "📖 ";

  if (state === "GREEN") {
    // Concluída: Verde Suave
    bgColor = BRAND.verde;
    borderColor = BRAND.verdeBorda;
    statusIcon = "✅ ";
  } else if (state === "RED") {
    // Bloqueada: branco com borda tracejada em Tijolo
    bgColor = "#FFFFFF";
    borderColor = BRAND.tijolo;
    textColor = BRAND.cinza;
    dashes = [6, 4];
    statusIcon = "⏳ ";
  }

  const formattedLabel = `${statusIcon}<b>${subject.name}</b>\n${subject.period}º Período • ${subject.credits} cr • ${subject.workload}h`;

  return {
    id: subject.id,
    label: formattedLabel,
    level: subject.period,
    shape: "box",
    margin: { top: 12, right: 16, bottom: 12, left: 16 },
    shapeProperties: { borderRadius: 10, borderDashes: dashes },
    color: {
      background: bgColor,
      border: borderColor,
      highlight: { background: bgColor, border: BRAND.profundo },
      hover: { background: bgColor, border: BRAND.profundo }
    },
    font: {
      color: textColor,
      size: 13,
      face: "Open Sans, Arial, sans-serif",
      multi: "html",
      bold: { color: state === "RED" ? BRAND.cinza : BRAND.profundo, face: "Montserrat, Arial, sans-serif" }
    },
    borderWidth: 2,
    shadow: {
      enabled: true,
      color: "rgba(37,75,120,0.15)",
      size: 6,
      x: 0,
      y: 2
    }
  };
}

/**
 * Depth-First Search Cycle Detector
 */
export function detectCircularDependencies(course) {
  if (!course || !course.subjects) return false;

  const graph = new Map();
  course.subjects.forEach(s => graph.set(s.id, s.prereqs || []));

  const visited = new Set();
  const recStack = new Set();

  function isCyclicUtil(nodeId) {
    if (!visited.has(nodeId)) {
      visited.add(nodeId);
      recStack.add(nodeId);

      const neighbors = graph.get(nodeId) || [];
      for (const neighbor of neighbors) {
        if (!visited.has(neighbor) && isCyclicUtil(neighbor)) {
          return true;
        } else if (recStack.has(neighbor)) {
          return true;
        }
      }
    }
    recStack.delete(nodeId);
    return false;
  }

  for (const subj of course.subjects) {
    if (isCyclicUtil(subj.id)) {
      return true;
    }
  }

  return false;
}
