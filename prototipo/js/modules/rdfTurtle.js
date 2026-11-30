/**
 * W3C Semantic RDF Turtle (.ttl) Parser and Serializer
 */
export function generateCourseTurtleRdf(course) {
  const coursePrefix = course.code || course.id;
  let ttl = "";
  ttl += `@prefix : <http://example.org/curriculum#> .\n`;
  ttl += `@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .\n`;
  ttl += `@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .\n\n`;

  ttl += `### Ontology Definition for Course: ${course.name}\n`;
  ttl += `:${coursePrefix} a :Course ;\n`;
  ttl += `    rdfs:label "${course.name}" ;\n`;
  ttl += `    :description "${course.description}" .\n\n`;

  ttl += `### Subject Entities and Dependencies\n`;
  course.subjects.forEach(s => {
    ttl += `:${s.id} a :Subject ;\n`;
    ttl += `    rdfs:label "${s.name}" ;\n`;
    ttl += `    :hasCode "${s.id}" ;\n`;
    ttl += `    :period "${s.period}"^^xsd:integer ;\n`;
    ttl += `    :credits "${s.credits}"^^xsd:integer ;\n`;
    ttl += `    :workload "${s.workload}"^^xsd:integer ;\n`;
    ttl += `    :belongsTo :${coursePrefix} ;\n`;

    if (s.prereqs && s.prereqs.length > 0) {
      const prereqRefs = s.prereqs.map(p => `:${p}`).join(" , ");
      ttl += `    :hasPrerequisite ${prereqRefs} ;\n`;
    }

    if (s.coreqs && s.coreqs.length > 0) {
      const coreqRefs = s.coreqs.map(c => `:${c}`).join(" , ");
      ttl += `    :hasCorequisite ${coreqRefs} ;\n`;
    }

    ttl += `    :isAvailable "true"^^xsd:boolean .\n\n`;
  });

  return ttl;
}

export function parseTurtleString(ttlString) {
  const subjectsMap = new Map();
  const rawLines = ttlString.split("\n");
  let currentSubjectId = null;

  for (let line of rawLines) {
    line = line.trim();
    if (!line || line.startsWith("#") || line.startsWith("@prefix")) continue;

    const subjMatch = line.match(/^:([A-Za-z0-9_]+)\s+a\s+:Subject/);
    if (subjMatch) {
      currentSubjectId = subjMatch[1];
      if (!subjectsMap.has(currentSubjectId)) {
        subjectsMap.set(currentSubjectId, {
          id: currentSubjectId,
          name: currentSubjectId,
          period: 1,
          credits: 4,
          workload: 60,
          prereqs: [],
          coreqs: []
        });
      }
      continue;
    }

    if (currentSubjectId && subjectsMap.has(currentSubjectId)) {
      const currentObj = subjectsMap.get(currentSubjectId);

      const labelMatch = line.match(/rdfs:label\s+"([^"]+)"/);
      if (labelMatch) currentObj.name = labelMatch[1];

      const periodMatch = line.match(/:period\s+"(\d+)"/);
      if (periodMatch) currentObj.period = parseInt(periodMatch[1], 10);

      const creditsMatch = line.match(/:credits\s+"(\d+)"/);
      if (creditsMatch) currentObj.credits = parseInt(creditsMatch[1], 10);

      const workloadMatch = line.match(/:workload\s+"(\d+)"/);
      if (workloadMatch) currentObj.workload = parseInt(workloadMatch[1], 10);

      const prereqMatch = line.match(/:hasPrerequisite\s+([^;.]+)/);
      if (prereqMatch) {
        const reqs = prereqMatch[1].match(/:([A-Za-z0-9_]+)/g);
        if (reqs) {
          reqs.forEach(r => {
            const reqId = r.replace(":", "");
            if (!currentObj.prereqs.includes(reqId)) currentObj.prereqs.push(reqId);
          });
        }
      }

      const coreqMatch = line.match(/:hasCorequisite\s+([^;.]+)/);
      if (coreqMatch) {
        const reqs = coreqMatch[1].match(/:([A-Za-z0-9_]+)/g);
        if (reqs) {
          reqs.forEach(r => {
            const reqId = r.replace(":", "");
            if (!currentObj.coreqs.includes(reqId)) currentObj.coreqs.push(reqId);
          });
        }
      }

      if (line.endsWith(".")) {
        currentSubjectId = null;
      }
    }
  }

  return Array.from(subjectsMap.values());
}
