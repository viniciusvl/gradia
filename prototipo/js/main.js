import { INITIAL_UNIVERSITY_DATA, RBAC_ROLES } from './data/mockData.js';
import { getNodeVisualProps, detectCircularDependencies, BRAND } from './graph/graphConfig.js';
import { generateCourseTurtleRdf, parseTurtleString } from './modules/rdfTurtle.js';
import { showToast, openModal, closeModal } from './modules/uiHelpers.js';

/**
 * Main Application State
 */
let UNIVERSITY_DATA = JSON.parse(JSON.stringify(INITIAL_UNIVERSITY_DATA));
let currentRole = RBAC_ROLES.admin;
let isEditorMode = false; // False = Visão Aluno (default), True = Painel Admin / Editor

let currentSelectedCampus = null;
let currentSelectedCenter = null;
let currentSelectedCourse = null;

let subjectStateMap = new Map();
let completedSubjectIds = new Set();

let networkInstance = null;
let visNodesDataSet = null;
let visEdgesDataSet = null;
let pendingImportCourse = null;

// DOM Cache
const roleSelector = document.getElementById("roleSelector");
const currentRoleBadge = document.getElementById("currentRoleBadge");
const userDisplayName = document.getElementById("userDisplayName");
const btnModeStudent = document.getElementById("btnModeStudent");
const btnModeAdmin = document.getElementById("btnModeAdmin");
const btnOpenLoginModal = document.getElementById("btnOpenLoginModal");

const campusSelect = document.getElementById("campusSelect");
const centerSelect = document.getElementById("centerSelect");
const courseSelect = document.getElementById("courseSelect");
const campusLockInfo = document.getElementById("campusLockInfo");
const centerLockInfo = document.getElementById("centerLockInfo");
const courseLockInfo = document.getElementById("courseLockInfo");

const dashboardHeader = document.getElementById("dashboardHeader");
const adminActionBar = document.getElementById("adminActionBar");
const adminSidebar = document.getElementById("adminSidebar");
const visualArea = document.getElementById("visualArea");
const displayCourseName = document.getElementById("displayCourseName");
const displayCourseSub = document.getElementById("displayCourseSub");
const progressPercent = document.getElementById("progressPercent");
const progressFill = document.getElementById("progressFill");
const completedSubjectsCount = document.getElementById("completedSubjectsCount");
const totalSubjectsCount = document.getElementById("totalSubjectsCount");
const completedCredits = document.getElementById("completedCredits");
const totalCredits = document.getElementById("totalCredits");
const emptyPlaceholder = document.getElementById("emptyPlaceholder");
const graphLegend = document.getElementById("graphLegend");
const graphControls = document.getElementById("graphControls");
const periodGuidance = document.getElementById("periodGuidance");
const circularWarningBanner = document.getElementById("circularWarningBanner");

// Sidebar & action buttons
const scopeRoleName = document.getElementById("scopeRoleName");
const scopeCreatePerm = document.getElementById("scopeCreatePerm");
const btnToggleGrid = document.getElementById("btnToggleGrid");
const btnSnapGrid = document.getElementById("btnSnapGrid");
const btnOpenAddSubjectModal = document.getElementById("btnOpenAddSubjectModal");
const btnToggleConnectMode = document.getElementById("btnToggleConnectMode");
const btnOpenExportModal = document.getElementById("btnOpenExportModal");
const btnOpenImportModal = document.getElementById("btnOpenImportModal");
const btnSaveCourse = document.getElementById("btnSaveCourse");
const resetProgressBtn = document.getElementById("resetProgressBtn");

// Modals
const loginModal = document.getElementById("loginModal");
const subjectModal = document.getElementById("subjectModal");
const exportModal = document.getElementById("exportModal");
const importModal = document.getElementById("importModal");
const createEntityModal = document.getElementById("createEntityModal");

/**
 * App Bootstrap
 */
export function initApp() {
  populateCampusDropdown();
  
  // Default selection: Campus I -> CI -> Ciência da Computação
  campusSelect.value = "campus_1";
  triggerCampusChange("campus_1");
  centerSelect.value = "ci";
  triggerCenterChange("ci");
  courseSelect.value = "cc_ci";
  triggerCourseChange("cc_ci");

  applyRoleScope(RBAC_ROLES.aluno);
  setupEventListeners();
  setupModalListeners();
  setupImportExportListeners();
}

/**
 * RBAC Scoping Logic
 */
function applyRoleScope(role) {
  currentRole = role;
  currentRoleBadge.textContent = role.badge;
  userDisplayName.textContent = role.userName;
  roleSelector.value = role.id;

  if (scopeRoleName) scopeRoleName.textContent = role.title;
  if (scopeCreatePerm) scopeCreatePerm.textContent = role.canCreateEntities ? "Campi / Centros / Cursos" : "Apenas Matriz do Escopo";

  // Se for o papel Aluno, trava no modo "Visão Aluno" (desabilita entrar em modo de edição)
  if (role.isStudent) {
    btnModeAdmin.style.opacity = "0.5";
    btnModeAdmin.title = "Discentes não possuem permissão para editar matrizes curriculares.";
    setMode(false);
  } else {
    btnModeAdmin.style.opacity = "1";
    btnModeAdmin.title = "Painel Administrativo e Edição da Matriz";
    setMode(true); // Se for gestor/admin, abre diretamente o editor
  }

  populateCampusDropdown();

  if (role.scopedCampusId) {
    campusSelect.value = role.scopedCampusId;
    campusSelect.disabled = true;
    campusLockInfo.style.display = "block";
    triggerCampusChange(role.scopedCampusId);

    if (role.scopedCenterId) {
      centerSelect.value = role.scopedCenterId;
      centerSelect.disabled = true;
      centerLockInfo.style.display = "block";
      triggerCenterChange(role.scopedCenterId);

      if (role.scopedCourseId) {
        courseSelect.value = role.scopedCourseId;
        courseSelect.disabled = true;
        courseLockInfo.style.display = "block";
        triggerCourseChange(role.scopedCourseId);
      } else {
        courseSelect.disabled = false;
        courseLockInfo.style.display = "none";
      }
    } else {
      centerSelect.disabled = false;
      centerLockInfo.style.display = "none";
      courseSelect.disabled = true;
      courseLockInfo.style.display = "none";
    }
  } else {
    campusSelect.disabled = false;
    campusLockInfo.style.display = "none";
    centerLockInfo.style.display = "none";
    courseLockInfo.style.display = "none";
  }

  showToast(`Papel ativo: ${role.title}`);
}

function populateCampusDropdown() {
  campusSelect.innerHTML = `<option value="" disabled selected>Selecione o Campus...</option>`;
  UNIVERSITY_DATA.forEach(campus => {
    if (currentRole.scopedCampusId && campus.id !== currentRole.scopedCampusId) return;
    const opt = document.createElement("option");
    opt.value = campus.id;
    opt.textContent = campus.name;
    campusSelect.appendChild(opt);
  });
}

function triggerCampusChange(campusId) {
  currentSelectedCampus = UNIVERSITY_DATA.find(c => c.id === campusId);
  currentSelectedCenter = null;
  currentSelectedCourse = null;

  centerSelect.innerHTML = `<option value="" disabled selected>Selecione o Centro...</option>`;
  centerSelect.disabled = false;
  courseSelect.innerHTML = `<option value="" disabled selected>Selecione o Curso...</option>`;
  courseSelect.disabled = true;

  if (currentSelectedCampus) {
    currentSelectedCampus.centers.forEach(center => {
      if (currentRole.scopedCenterId && center.id !== currentRole.scopedCenterId) return;
      const opt = document.createElement("option");
      opt.value = center.id;
      opt.textContent = center.name;
      centerSelect.appendChild(opt);
    });
  }

  clearVisualization();
}

function triggerCenterChange(centerId) {
  if (!currentSelectedCampus) return;
  currentSelectedCenter = currentSelectedCampus.centers.find(c => c.id === centerId);
  currentSelectedCourse = null;

  courseSelect.innerHTML = `<option value="" disabled selected>Selecione o Curso...</option>`;
  courseSelect.disabled = false;

  if (currentSelectedCenter) {
    currentSelectedCenter.courses.forEach(course => {
      if (currentRole.scopedCourseId && course.id !== currentRole.scopedCourseId) return;
      const opt = document.createElement("option");
      opt.value = course.id;
      opt.textContent = course.name;
      courseSelect.appendChild(opt);
    });
  }

  clearVisualization();
}

function triggerCourseChange(courseId) {
  if (!currentSelectedCenter) return;
  currentSelectedCourse = currentSelectedCenter.courses.find(c => c.id === courseId);
  loadCourseCurriculum(currentSelectedCourse);
}

/**
 * Mode Switching:
 * Visão Aluno (default) vs. Painel Admin / Editor
 */
function setMode(adminMode) {
  isEditorMode = adminMode;
  btnModeStudent.classList.toggle("active", !adminMode);
  btnModeAdmin.classList.toggle("active", adminMode);

  // Exclusivity: Editor controls and sidebar only visible in Admin mode
  adminSidebar.style.display = adminMode ? "flex" : "none";
  adminActionBar.style.display = (adminMode && currentSelectedCourse) ? "flex" : "none";
  dashboardHeader.style.display = (!adminMode && currentSelectedCourse) ? "flex" : "none";

  // Guidance pop-up shown ONLY in student mode
  if (periodGuidance) {
    periodGuidance.style.display = (!adminMode && currentSelectedCourse) ? "flex" : "none";
  }

  // Update Vis.js network interaction rules
  if (networkInstance) {
    configureNetworkInteractions();
  }
}

/**
 * Progression & Dependency Calculations
 */
function computeInitialState(course) {
  subjectStateMap.clear();
  course.subjects.forEach(subj => {
    if (completedSubjectIds.has(subj.id)) {
      subjectStateMap.set(subj.id, "GREEN");
    } else {
      const prereqs = subj.prereqs || [];
      if (prereqs.length === 0) {
        subjectStateMap.set(subj.id, "BLUE");
      } else {
        const allMet = prereqs.every(reqId => completedSubjectIds.has(reqId));
        subjectStateMap.set(subj.id, allMet ? "BLUE" : "RED");
      }
    }
  });
}

function updateAllSubjectStates() {
  if (!currentSelectedCourse) return;
  currentSelectedCourse.subjects.forEach(subj => {
    if (completedSubjectIds.has(subj.id)) {
      subjectStateMap.set(subj.id, "GREEN");
    } else {
      const prereqs = subj.prereqs || [];
      const allMet = prereqs.length === 0 || prereqs.every(reqId => completedSubjectIds.has(reqId));
      subjectStateMap.set(subj.id, allMet ? "BLUE" : "RED");
    }
  });
}

/**
 * Node Click Handling:
 * In Student Mode: Toggles completion (Azul/Verde)
 * In Admin Mode: Opens quick-edit modal
 */
function handleNodeClick(subjectId) {
  if (isEditorMode) {
    const subj = currentSelectedCourse.subjects.find(s => s.id === subjectId);
    if (subj) openSubjectModal(subj);
    return;
  }

  // ALUNO MODE: Toggle complete/pending
  if (completedSubjectIds.has(subjectId)) {
    completedSubjectIds.delete(subjectId);
  } else {
    completedSubjectIds.add(subjectId);
  }

  updateAllSubjectStates();
  updateVisGraphNodes();
  updateDashboardMetrics();
}

function updateDashboardMetrics() {
  if (!currentSelectedCourse) return;

  const totalCount = currentSelectedCourse.subjects.length;
  const greenCount = completedSubjectIds.size;
  const percent = totalCount > 0 ? Math.round((greenCount / totalCount) * 100) : 0;

  let totalCourseWorkload = 0;
  let completedCourseWorkload = 0;

  currentSelectedCourse.subjects.forEach(s => {
    const wl = s.workload || (s.credits * 15) || 60;
    totalCourseWorkload += wl;
    if (completedSubjectIds.has(s.id)) {
      completedCourseWorkload += wl;
    }
  });

  progressPercent.textContent = `${percent}%`;
  progressFill.style.width = `${percent}%`;
  completedSubjectsCount.textContent = greenCount;
  totalSubjectsCount.textContent = totalCount;
  completedCredits.textContent = completedCourseWorkload;
  totalCredits.textContent = totalCourseWorkload;
}

function updateVisGraphNodes() {
  if (!currentSelectedCourse || !visNodesDataSet) return;
  const updatedNodes = currentSelectedCourse.subjects.map(subj => {
    const state = subjectStateMap.get(subj.id);
    return getNodeVisualProps(subj, state);
  });
  visNodesDataSet.update(updatedNodes);
}

// O vis-network só aceita um idioma próprio se ele vier nas opções de criação do grafo
const VIS_LOCALE_OPTIONS = {
  locale: 'pt-br',
  locales: {
    'pt-br': {
      edit: 'Editar',
      del: 'Excluir Selecionado',
      back: 'Voltar',
      close: 'Fechar',
      addNode: 'Adicionar Matéria',
      addEdge: 'Adicionar Dependência (Seta)',
      editNode: 'Editar Matéria',
      editEdge: 'Editar Dependência',
      addDescription: 'Clique em um espaço vazio para criar uma nova matéria.',
      edgeDescription: 'Clique e arraste de uma matéria para outra para criar um pré-requisito.',
      editEdgeDescription: 'Arraste os pontos finais para reconectar a dependência.',
      createEdgeError: 'Não é possível conectar dependências desta forma.',
      deleteClusterError: 'Grupos não podem ser excluídos.',
      editClusterError: 'Grupos não podem ser editados.'
    }
  }
};

function configureNetworkInteractions() {
  if (!networkInstance) return;
  networkInstance.setOptions({
    interaction: {
      dragNodes: true,
      dragView: true,
      zoomView: true,
      hover: true
    },
    manipulation: {
      enabled: isEditorMode,
      initiallyActive: false,
      addNode: function(nodeData, callback) {
        openSubjectModal(null);
        callback(null);
      },
      editNode: function(nodeData, callback) {
        const subj = currentSelectedCourse.subjects.find(s => s.id === nodeData.id);
        if (subj) openSubjectModal(subj);
        callback(null);
      },
      deleteNode: function(nodeData, callback) {
        const nodeIds = nodeData.nodes;
        if (nodeIds && nodeIds.length > 0) {
          const idToDelete = nodeIds[0];
          const subj = currentSelectedCourse.subjects.find(s => s.id === idToDelete);
          if (subj && confirm(`Deseja remover a disciplina "${subj.name}" da matriz?`)) {
            currentSelectedCourse.subjects = currentSelectedCourse.subjects.filter(s => s.id !== idToDelete);
            currentSelectedCourse.subjects.forEach(s => {
              s.prereqs = (s.prereqs || []).filter(p => p !== idToDelete);
              s.coreqs = (s.coreqs || []).filter(c => c !== idToDelete);
            });
            completedSubjectIds.delete(idToDelete);
            loadCourseCurriculum(currentSelectedCourse);
            showToast("Disciplina removida da matriz.", "danger");
            callback(nodeData);
            return;
          }
        }
        callback(null);
      },
      addEdge: function(edgeData, callback) {
        if (edgeData.from === edgeData.to) {
          showToast("Uma matéria não pode ser pré-requisito dela mesma!", "danger");
          callback(null);
          return;
        }

        const targetSubject = currentSelectedCourse.subjects.find(s => s.id === edgeData.to);
        if (targetSubject) {
          if (!targetSubject.prereqs.includes(edgeData.from)) {
            targetSubject.prereqs.push(edgeData.from);
            showToast(`Novo pré-requisito criado: ${edgeData.from} → ${edgeData.to}`, "success");
          }
        }

        edgeData.arrows = { to: { enabled: true, type: "arrow" } };
        edgeData.color = { color: BRAND.tijolo, highlight: BRAND.azul };
        callback(edgeData);

        const hasCycle = detectCircularDependencies(currentSelectedCourse);
        circularWarningBanner.style.display = hasCycle ? "flex" : "none";
        updateAllSubjectStates();
        updateVisGraphNodes();
      }
    }
  });
}

function clearVisualization() {
  if (networkInstance) {
    networkInstance.destroy();
    networkInstance = null;
  }
  dashboardHeader.style.display = "none";
  adminActionBar.style.display = "none";
  graphLegend.style.display = "none";
  graphControls.style.display = "none";
  if (periodGuidance) periodGuidance.style.display = "none";
  circularWarningBanner.style.display = "none";
  emptyPlaceholder.style.display = "flex";
  completedSubjectIds.clear();
  subjectStateMap.clear();
}

function loadCourseCurriculum(course) {
  if (!course) return;

  emptyPlaceholder.style.display = "none";
  graphLegend.style.display = "block";
  graphControls.style.display = "flex";
  
  if (isEditorMode) {
    adminActionBar.style.display = "flex";
    dashboardHeader.style.display = "none";
    if (periodGuidance) periodGuidance.style.display = "none";
  } else {
    dashboardHeader.style.display = "flex";
    adminActionBar.style.display = "none";
    if (periodGuidance) periodGuidance.style.display = "flex";
  }

  displayCourseName.textContent = course.name;
  displayCourseSub.textContent = `${currentSelectedCampus ? currentSelectedCampus.name : ''} • ${currentSelectedCenter ? currentSelectedCenter.name : ''} • ${course.description}`;

  completedSubjectIds.clear();
  computeInitialState(course);

  const nodesArray = course.subjects.map(subj => {
    const state = subjectStateMap.get(subj.id);
    return getNodeVisualProps(subj, state);
  });

  const edgesArray = [];
  course.subjects.forEach(subj => {
    if (subj.prereqs && subj.prereqs.length > 0) {
      subj.prereqs.forEach(preId => {
        edgesArray.push({
          id: `${preId}->${subj.id}`,
          from: preId,
          to: subj.id,
          arrows: { to: { enabled: true, scaleFactor: 1, type: "arrow" } },
          color: { color: BRAND.tijolo, highlight: BRAND.azul, hover: BRAND.profundo },
          smooth: { type: "cubicBezier", forceDirection: "horizontal", roundness: 0.5 },
          width: 2
        });
      });
    }
  });

  visNodesDataSet = new vis.DataSet(nodesArray);
  visEdgesDataSet = new vis.DataSet(edgesArray);

  const container = document.getElementById("network-canvas");
  const data = { nodes: visNodesDataSet, edges: visEdgesDataSet };

  const options = {
    ...VIS_LOCALE_OPTIONS,
    autoResize: true,
    height: '100%',
    width: '100%',
    layout: {
      hierarchical: {
        enabled: true,
        direction: "LR",
        sortMethod: "directed",
        levelSeparation: 320,
        nodeSpacing: 100,
        treeSpacing: 120,
        parentCentralization: true
      }
    },
    physics: {
      hierarchicalRepulsion: { nodeDistance: 160 }
    }
  };

  if (networkInstance) {
    networkInstance.destroy();
  }

  networkInstance = new vis.Network(container, data, options);
  configureNetworkInteractions();

  networkInstance.on("click", function(params) {
    if (params.nodes.length > 0) {
      handleNodeClick(params.nodes[0]);
    }
  });

  networkInstance.on("doubleClick", function(params) {
    if (params.nodes.length > 0) {
      const subj = currentSelectedCourse.subjects.find(s => s.id === params.nodes[0]);
      if (subj) openSubjectModal(subj);
    }
  });

  const hasCycle = detectCircularDependencies(course);
  circularWarningBanner.style.display = hasCycle ? "flex" : "none";
  updateDashboardMetrics();

  setTimeout(() => {
    if (networkInstance) {
      networkInstance.fit({ animation: { duration: 500, easingFunction: "easeInOutQuad" } });
    }
  }, 150);
}

/**
 * Event Listeners Setup
 */
function setupEventListeners() {
  roleSelector.addEventListener("change", (e) => {
    const selected = RBAC_ROLES[e.target.value];
    if (selected) applyRoleScope(selected);
  });

  btnModeStudent.addEventListener("click", () => setMode(false));
  btnModeAdmin.addEventListener("click", () => setMode(true));
  btnOpenLoginModal.addEventListener("click", () => openModal(loginModal));

  campusSelect.addEventListener("change", (e) => triggerCampusChange(e.target.value));
  centerSelect.addEventListener("change", (e) => triggerCenterChange(e.target.value));
  courseSelect.addEventListener("change", (e) => {
    triggerCourseChange(e.target.value);
    if (isEditorMode) adminActionBar.style.display = "flex";
  });

  document.getElementById("btnFit").addEventListener("click", () => {
    if (networkInstance) networkInstance.fit({ animation: { duration: 400, easingFunction: "easeInOutQuad" } });
  });
  document.getElementById("btnZoomIn").addEventListener("click", () => {
    if (!networkInstance) return;
    networkInstance.moveTo({ scale: networkInstance.getScale() * 1.3, animation: { duration: 200 } });
  });
  document.getElementById("btnZoomOut").addEventListener("click", () => {
    if (!networkInstance) return;
    networkInstance.moveTo({ scale: networkInstance.getScale() * 0.75, animation: { duration: 200 } });
  });

  btnToggleGrid.addEventListener("click", () => {
    visualArea.classList.toggle("no-grid");
    showToast(visualArea.classList.contains("no-grid") ? "Grade desativada" : "Grade ativada");
  });

  btnSnapGrid.addEventListener("click", () => {
    if (!networkInstance) return;
    networkInstance.fit();
    showToast("Nós alinhados à grade da matriz curricular!");
  });

  btnOpenAddSubjectModal.addEventListener("click", () => {
    if (!currentSelectedCourse) {
      showToast("Selecione um curso antes de adicionar disciplinas!", "danger");
      return;
    }
    openSubjectModal(null);
  });

  let isConnectMode = false;
  btnToggleConnectMode.addEventListener("click", () => {
    if (!networkInstance) return;
    isConnectMode = !isConnectMode;
    btnToggleConnectMode.classList.toggle("btn-primary", isConnectMode);
    if (isConnectMode) {
      networkInstance.addEdgeMode();
      showToast("Modo de conexão ativado: arraste de uma matéria para outra para criar dependência.");
    } else {
      networkInstance.disableEditMode();
      showToast("Modo de navegação restaurado.");
    }
  });

  btnSaveCourse.addEventListener("click", () => {
    if (!currentSelectedCourse) return;
    const hasCycle = detectCircularDependencies(currentSelectedCourse);
    circularWarningBanner.style.display = hasCycle ? "flex" : "none";
    showToast(`Matriz do curso "${currentSelectedCourse.name}" salva com sucesso!`, "success");
  });

  resetProgressBtn.addEventListener("click", () => {
    if (!currentSelectedCourse) return;
    completedSubjectIds.clear();
    computeInitialState(currentSelectedCourse);
    updateVisGraphNodes();
    updateDashboardMetrics();
    showToast("Progresso do estudante reiniciado.");
  });

  const btnClosePeriodTip = document.getElementById("btnClosePeriodTip");
  if (btnClosePeriodTip) {
    btnClosePeriodTip.addEventListener("click", () => {
      periodGuidance.style.display = "none";
    });
  }

  window.addEventListener("resize", () => {
    if (networkInstance) networkInstance.redraw();
  });

  document.getElementById("sideNavEntities").addEventListener("click", () => {
    if (!currentRole.canCreateEntities) {
      showToast("Apenas o Administrador do Sistema pode criar novas entidades.", "danger");
      return;
    }
    openCreateEntityModal();
  });

  document.getElementById("sideNavSemantic").addEventListener("click", () => {
    if (!currentSelectedCourse) {
      showToast("Selecione um curso para inspecionar a semântica RDF.", "danger");
      return;
    }
    openExportModal();
  });
}

/**
 * Subject Modal: Add / Edit
 */
function openSubjectModal(subjectToEdit) {
  if (!currentSelectedCourse) return;

  const modalTitle = document.getElementById("subjectModalTitle");
  const editOrigId = document.getElementById("editSubjectOriginalId");
  const codeInput = document.getElementById("subjInputCode");
  const nameInput = document.getElementById("subjInputName");
  const periodInput = document.getElementById("subjInputPeriod");
  const creditsInput = document.getElementById("subjInputCredits");
  const workloadInput = document.getElementById("subjInputWorkload");
  const btnDelete = document.getElementById("btnDeleteSubject");

  const prereqContainer = document.getElementById("prereqMultiSelectContainer");
  const coreqContainer = document.getElementById("coreqMultiSelectContainer");

  prereqContainer.innerHTML = "";
  coreqContainer.innerHTML = "";

  const allSubjects = currentSelectedCourse.subjects;

  if (subjectToEdit) {
    modalTitle.textContent = "✏️ Editar Disciplina";
    editOrigId.value = subjectToEdit.id;
    codeInput.value = subjectToEdit.id;
    nameInput.value = subjectToEdit.name;
    periodInput.value = subjectToEdit.period;
    creditsInput.value = subjectToEdit.credits;
    workloadInput.value = subjectToEdit.workload;
    btnDelete.style.display = "block";
  } else {
    modalTitle.textContent = "➕ Adicionar Nova Disciplina";
    editOrigId.value = "";
    codeInput.value = `DISC_${allSubjects.length + 1}`;
    nameInput.value = "";
    periodInput.value = 1;
    creditsInput.value = 4;
    workloadInput.value = 60;
    btnDelete.style.display = "none";
  }

  allSubjects.forEach(s => {
    if (subjectToEdit && s.id === subjectToEdit.id) return;

    const isPreChecked = subjectToEdit && (subjectToEdit.prereqs || []).includes(s.id);
    const preItem = document.createElement("label");
    preItem.className = "check-item";
    preItem.innerHTML = `
      <input type="checkbox" name="subjPrereqs" value="${s.id}" ${isPreChecked ? "checked" : ""}>
      <span><strong>${s.name}</strong> [${s.period}º P • ${s.id}]</span>
    `;
    prereqContainer.appendChild(preItem);

    const isCoChecked = subjectToEdit && (subjectToEdit.coreqs || []).includes(s.id);
    const coItem = document.createElement("label");
    coItem.className = "check-item";
    coItem.innerHTML = `
      <input type="checkbox" name="subjCoreqs" value="${s.id}" ${isCoChecked ? "checked" : ""}>
      <span><strong>${s.name}</strong> [${s.period}º P • ${s.id}]</span>
    `;
    coreqContainer.appendChild(coItem);
  });

  openModal(subjectModal);
}

function saveSubjectForm() {
  if (!currentSelectedCourse) return;

  const origId = document.getElementById("editSubjectOriginalId").value;
  const code = document.getElementById("subjInputCode").value.trim();
  const name = document.getElementById("subjInputName").value.trim();
  const period = parseInt(document.getElementById("subjInputPeriod").value, 10) || 1;
  const credits = parseInt(document.getElementById("subjInputCredits").value, 10) || 4;
  const workload = parseInt(document.getElementById("subjInputWorkload").value, 10) || 60;

  if (!code || !name) {
    showToast("Preencha o código e o nome da disciplina!", "danger");
    return;
  }

  const selectedPrereqs = Array.from(document.querySelectorAll("input[name='subjPrereqs']:checked")).map(cb => cb.value);
  const selectedCoreqs = Array.from(document.querySelectorAll("input[name='subjCoreqs']:checked")).map(cb => cb.value);

  if (origId) {
    const existing = currentSelectedCourse.subjects.find(s => s.id === origId);
    if (existing) {
      existing.id = code;
      existing.name = name;
      existing.period = period;
      existing.credits = credits;
      existing.workload = workload;
      existing.prereqs = selectedPrereqs;
      existing.coreqs = selectedCoreqs;

      if (origId !== code) {
        currentSelectedCourse.subjects.forEach(s => {
          s.prereqs = s.prereqs.map(p => p === origId ? code : p);
          s.coreqs = (s.coreqs || []).map(c => c === origId ? code : c);
        });
        if (completedSubjectIds.has(origId)) {
          completedSubjectIds.delete(origId);
          completedSubjectIds.add(code);
        }
      }
    }
  } else {
    if (currentSelectedCourse.subjects.some(s => s.id === code)) {
      showToast(`Já existe uma matéria com o código "${code}"!`, "danger");
      return;
    }

    const newSubj = {
      id: code,
      name: name,
      period: period,
      credits: credits,
      workload: workload,
      prereqs: selectedPrereqs,
      coreqs: selectedCoreqs
    };
    currentSelectedCourse.subjects.push(newSubj);
  }

  closeModal(subjectModal);
  const hasCycle = detectCircularDependencies(currentSelectedCourse);
  circularWarningBanner.style.display = hasCycle ? "flex" : "none";
  loadCourseCurriculum(currentSelectedCourse);
  showToast(`Disciplina "${name}" salva com sucesso!`, "success");
}

function setupModalListeners() {
  document.querySelectorAll(".modal-backdrop").forEach(backdrop => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal(backdrop);
    });
  });

  document.querySelectorAll("[data-close]").forEach(btn => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-close");
      const targetModal = document.getElementById(targetId);
      if (targetModal) closeModal(targetModal);
    });
  });

  document.getElementById("btnConfirmLogin").addEventListener("click", () => {
    const chosenRoleKey = document.getElementById("loginSelectRole").value;
    const roleObj = RBAC_ROLES[chosenRoleKey];
    if (roleObj) {
      applyRoleScope(roleObj);
      closeModal(loginModal);
      showToast(`Autenticado com sucesso como ${roleObj.userName}!`, "success");
    }
  });

  document.getElementById("btnSaveSubjectModal").addEventListener("click", saveSubjectForm);

  document.getElementById("btnDeleteSubject").addEventListener("click", () => {
    const origId = document.getElementById("editSubjectOriginalId").value;
    if (!origId || !currentSelectedCourse) return;

    if (confirm(`Deseja realmente remover esta disciplina da matriz curricular?`)) {
      currentSelectedCourse.subjects = currentSelectedCourse.subjects.filter(s => s.id !== origId);
      currentSelectedCourse.subjects.forEach(s => {
        s.prereqs = s.prereqs.filter(p => p !== origId);
        s.coreqs = (s.coreqs || []).filter(c => c !== origId);
      });

      completedSubjectIds.delete(origId);
      closeModal(subjectModal);
      loadCourseCurriculum(currentSelectedCourse);
      showToast("Disciplina removida da matriz.", "danger");
    }
  });
}

/**
 * Turtle RDF Setup
 */
function openExportModal() {
  if (!currentSelectedCourse) return;
  const ttlString = generateCourseTurtleRdf(currentSelectedCourse);
  document.getElementById("exportTtlPreview").textContent = ttlString;
  openModal(exportModal);
}

function setupImportExportListeners() {
  btnOpenExportModal.addEventListener("click", openExportModal);

  document.getElementById("btnCopyTtl").addEventListener("click", () => {
    const text = document.getElementById("exportTtlPreview").textContent;
    navigator.clipboard.writeText(text);
    showToast("Código Turtle (.ttl) copiado!", "success");
  });

  document.getElementById("btnDownloadTtl").addEventListener("click", () => {
    if (!currentSelectedCourse) return;
    const text = document.getElementById("exportTtlPreview").textContent;
    const filename = `${currentSelectedCourse.id}_curriculum.ttl`;
    const blob = new Blob([text], { type: "text/turtle;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
    showToast(`Arquivo "${filename}" baixado!`, "success");
  });

  btnOpenImportModal.addEventListener("click", () => {
    if (!currentSelectedCourse) {
      showToast("Selecione um curso antes de importar a matriz!", "danger");
      return;
    }
    document.getElementById("importPreviewContainer").style.display = "none";
    document.getElementById("btnConfirmImport").disabled = true;
    document.getElementById("fileInputTtl").value = "";
    openModal(importModal);
  });

  const dropzone = document.getElementById("dropzoneTtl");
  const fileInput = document.getElementById("fileInputTtl");

  dropzone.addEventListener("click", () => fileInput.click());
  dropzone.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropzone.classList.add("dragover");
  });
  dropzone.addEventListener("dragleave", () => dropzone.classList.remove("dragover"));
  dropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    dropzone.classList.remove("dragover");
    if (e.dataTransfer.files.length > 0) {
      processTtlFile(e.dataTransfer.files[0]);
    }
  });

  fileInput.addEventListener("change", (e) => {
    if (e.target.files.length > 0) {
      processTtlFile(e.target.files[0]);
    }
  });

  document.getElementById("btnConfirmImport").addEventListener("click", () => {
    if (!pendingImportCourse || !currentSelectedCourse) return;
    currentSelectedCourse.subjects = pendingImportCourse;
    closeModal(importModal);
    const hasCycle = detectCircularDependencies(currentSelectedCourse);
    circularWarningBanner.style.display = hasCycle ? "flex" : "none";
    loadCourseCurriculum(currentSelectedCourse);
    showToast("Matriz importada com sucesso!", "success");
  });
}

function processTtlFile(file) {
  const reader = new FileReader();
  reader.onload = (e) => {
    const content = e.target.result;
    try {
      const parsedSubjects = parseTurtleString(content);
      if (parsedSubjects.length === 0) {
        showToast("Nenhuma disciplina (:Subject) encontrada no arquivo!", "danger");
        return;
      }

      let prereqsCount = 0;
      let totalCredits = 0;
      parsedSubjects.forEach(s => {
        prereqsCount += (s.prereqs ? s.prereqs.length : 0);
        totalCredits += (s.credits || 4);
      });

      pendingImportCourse = parsedSubjects;
      document.getElementById("importParsedSubjectsCount").textContent = parsedSubjects.length;
      document.getElementById("importParsedPrereqsCount").textContent = prereqsCount;
      document.getElementById("importParsedCreditsCount").textContent = totalCredits;
      document.getElementById("importRawPreview").textContent = content.slice(0, 500) + (content.length > 500 ? "\n... (restante oculto)" : "");

      document.getElementById("importPreviewContainer").style.display = "block";
      document.getElementById("btnConfirmImport").disabled = false;
      showToast(`Processadas ${parsedSubjects.length} disciplinas!`, "success");
    } catch (err) {
      showToast(`Erro ao processar: ${err.message}`, "danger");
    }
  };
  reader.readAsText(file);
}

/**
 * Entity Creation Modal (Admin Only)
 */
function openCreateEntityModal() {
  const typeSelect = document.getElementById("newEntityType");
  const parentCampusGrp = document.getElementById("parentCampusGroup");
  const parentCenterGrp = document.getElementById("parentCenterGroup");
  const parentCampSel = document.getElementById("parentCampusSelect");
  const parentCentSel = document.getElementById("parentCenterSelect");
  const courseDescGrp = document.getElementById("courseDescGroup");

  function updateFields() {
    const val = typeSelect.value;
    parentCampusGrp.style.display = (val === "center" || val === "course") ? "flex" : "none";
    parentCenterGrp.style.display = (val === "course") ? "flex" : "none";
    courseDescGrp.style.display = (val === "course") ? "flex" : "none";

    parentCampSel.innerHTML = "";
    UNIVERSITY_DATA.forEach(c => {
      const opt = document.createElement("option");
      opt.value = c.id;
      opt.textContent = c.name;
      parentCampSel.appendChild(opt);
    });

    function populateCenters() {
      parentCentSel.innerHTML = "";
      const camp = UNIVERSITY_DATA.find(c => c.id === parentCampSel.value);
      if (camp) {
        camp.centers.forEach(ct => {
          const opt = document.createElement("option");
          opt.value = ct.id;
          opt.textContent = ct.name;
          parentCentSel.appendChild(opt);
        });
      }
    }
    populateCenters();
    parentCampSel.onchange = populateCenters;
  }

  typeSelect.onchange = updateFields;
  updateFields();
  openModal(createEntityModal);
}

document.getElementById("btnConfirmCreateEntity").addEventListener("click", () => {
  const type = document.getElementById("newEntityType").value;
  const name = document.getElementById("newEntityName").value.trim();
  const desc = document.getElementById("newEntityDesc").value.trim();

  if (!name) {
    showToast("Digite o nome da entidade!", "danger");
    return;
  }

  if (type === "campus") {
    const newId = `campus_${Date.now()}`;
    UNIVERSITY_DATA.push({ id: newId, name: name, centers: [] });
    populateCampusDropdown();
    showToast(`Novo Campus "${name}" cadastrado!`, "success");
  } else if (type === "center") {
    const campId = document.getElementById("parentCampusSelect").value;
    const camp = UNIVERSITY_DATA.find(c => c.id === campId);
    if (camp) {
      camp.centers.push({ id: `center_${Date.now()}`, name: name, courses: [] });
      triggerCampusChange(campId);
      showToast(`Novo Centro "${name}" cadastrado!`, "success");
    }
  } else if (type === "course") {
    const campId = document.getElementById("parentCampusSelect").value;
    const centId = document.getElementById("parentCenterSelect").value;
    const camp = UNIVERSITY_DATA.find(c => c.id === campId);
    const cent = camp ? camp.centers.find(ct => ct.id === centId) : null;
    if (cent) {
      const newCourseId = `course_${Date.now()}`;
      const newCourse = {
        id: newCourseId,
        code: `CR_${Date.now().toString().slice(-4)}`,
        name: name,
        description: desc || "Curso de Graduação",
        subjects: []
      };
      cent.courses.push(newCourse);
      triggerCenterChange(centId);
      courseSelect.value = newCourseId;
      triggerCourseChange(newCourseId);
      showToast(`Novo Curso "${name}" criado com sucesso!`, "success");
    }
  }

  closeModal(createEntityModal);
});
