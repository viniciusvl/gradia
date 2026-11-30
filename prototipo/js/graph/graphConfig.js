/**
 * Visual styling and nodes configuration for Vis.js
 */
export function getNodeVisualProps(subject, state) {
  let bgColor = "#1d4ed8"; // Azul (Disponível)
  let borderColor = "#60a5fa";
  let statusIcon = "📖 ";

  if (state === "GREEN") {
    bgColor = "#047857"; // Verde (Concluída)
    borderColor = "#34d399";
    statusIcon = "✅ ";
  } else if (state === "RED") {
    bgColor = "#b91c1c"; // Vermelho (Pendente)
    borderColor = "#f87171";
    statusIcon = "⏳ ";
  }

  const formattedLabel = `${statusIcon}${subject.name}\n${subject.period}º Período • ${subject.credits} cr • ${subject.workload}h`;

  return {
    id: subject.id,
    label: formattedLabel,
    level: subject.period,
    shape: "box",
    margin: { top: 12, right: 16, bottom: 12, left: 16 },
    color: {
      background: bgColor,
      border: borderColor,
      highlight: { background: bgColor, border: "#ffffff" },
      hover: { background: bgColor, border: "#ffffff" }
    },
    font: {
      color: "#ffffff",
      size: 13,
      face: "Plus Jakarta Sans, sans-serif",
      multi: true,
      bold: { color: "#ffffff" }
    },
    borderWidth: 2,
    shadow: {
      enabled: true,
      color: "rgba(0,0,0,0.6)",
      size: 8,
      x: 2,
      y: 3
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
