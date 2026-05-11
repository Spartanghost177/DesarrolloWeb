const API_ALUMNOS = '/api/alumnos';
const API_MATERIAS = '/api/materias';
const API_INSCRIPCIONES = '/api/inscripciones';

// =========================
// ALUMNOS
// =========================
const formAlumno = document.getElementById('formAlumno');
const alumnoId = document.getElementById('alumnoId');
const nombreAlumno = document.getElementById('nombreAlumno');
const matriculaAlumno = document.getElementById('matriculaAlumno');
const carreraAlumno = document.getElementById('carreraAlumno');
const listaAlumnos = document.getElementById('listaAlumnos');

// =========================
// MATERIAS
// =========================
const formMateria = document.getElementById('formMateria');
const materiaId = document.getElementById('materiaId');
const nombreMateria = document.getElementById('nombreMateria');
const claveMateria = document.getElementById('claveMateria');
const creditosMateria = document.getElementById('creditosMateria');
const listaMaterias = document.getElementById('listaMaterias');

// =========================
// INSCRIPCIONES
// =========================
const formInscripcion = document.getElementById('formInscripcion');
const inscripcionId = document.getElementById('inscripcionId');
const selectAlumno = document.getElementById('selectAlumno');
const selectMateria = document.getElementById('selectMateria');
const listaInscripciones = document.getElementById('listaInscripciones');

// =========================
// MATERIAS POR ALUMNO
// =========================
const alumnoMateriasSelect = document.getElementById('alumnoMateriasSelect');
const btnVerMaterias = document.getElementById('btnVerMaterias');
const materiasAlumno = document.getElementById('materiasAlumno');


// =========================
// CARGAS GENERALES
// =========================
document.addEventListener('DOMContentLoaded', () => {
    cargarAlumnos();
    cargarMaterias();
    cargarInscripciones();
});


// =========================
// CRUD ALUMNOS
// =========================
formAlumno.addEventListener('submit', async (e) => {
    e.preventDefault();

    const data = {
        nombre: nombreAlumno.value,
        matricula: matriculaAlumno.value,
        carrera: carreraAlumno.value
    };

    if (alumnoId.value) {
        await fetch(`${API_ALUMNOS}/${alumnoId.value}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        alert('Alumno actualizado');
    } else {
        await fetch(API_ALUMNOS, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        alert('Alumno agregado');
    }

    formAlumno.reset();
    alumnoId.value = '';
    cargarAlumnos();
    cargarInscripciones();
});

async function cargarAlumnos() {
    const res = await fetch(API_ALUMNOS);
    const alumnos = await res.json();

    listaAlumnos.innerHTML = '';
    selectAlumno.innerHTML = '<option value="">Selecciona un alumno</option>';
    alumnoMateriasSelect.innerHTML = '<option value="">Selecciona un alumno</option>';

    alumnos.forEach(alumno => {
        listaAlumnos.innerHTML += `
      <div class="item">
        <strong>${alumno.nombre}</strong><br>
        Matrícula: ${alumno.matricula}<br>
        Carrera: ${alumno.carrera}
        <div class="actions">
          <button class="edit-btn" onclick="editarAlumno(${alumno.id}, '${alumno.nombre}', '${alumno.matricula}', '${alumno.carrera}')">Editar</button>
          <button class="delete-btn" onclick="eliminarAlumno(${alumno.id})">Eliminar</button>
        </div>
      </div>
    `;

        selectAlumno.innerHTML += `<option value="${alumno.id}">${alumno.nombre} - ${alumno.matricula}</option>`;
        alumnoMateriasSelect.innerHTML += `<option value="${alumno.id}">${alumno.nombre} - ${alumno.matricula}</option>`;
    });
}

function editarAlumno(id, nombre, matricula, carrera) {
    alumnoId.value = id;
    nombreAlumno.value = nombre;
    matriculaAlumno.value = matricula;
    carreraAlumno.value = carrera;
}

async function eliminarAlumno(id) {
    if (!confirm('¿Deseas eliminar este alumno?')) return;

    await fetch(`${API_ALUMNOS}/${id}`, { method: 'DELETE' });
    cargarAlumnos();
    cargarInscripciones();
}


// =========================
// CRUD MATERIAS
// =========================
formMateria.addEventListener('submit', async (e) => {
    e.preventDefault();

    const data = {
        nombre: nombreMateria.value,
        clave: claveMateria.value,
        creditos: creditosMateria.value
    };

    if (materiaId.value) {
        await fetch(`${API_MATERIAS}/${materiaId.value}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        alert('Materia actualizada');
    } else {
        await fetch(API_MATERIAS, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        alert('Materia agregada');
    }

    formMateria.reset();
    materiaId.value = '';
    cargarMaterias();
    cargarInscripciones();
});

async function cargarMaterias() {
    const res = await fetch(API_MATERIAS);
    const materias = await res.json();

    listaMaterias.innerHTML = '';
    selectMateria.innerHTML = '<option value="">Selecciona una materia</option>';

    materias.forEach(materia => {
        listaMaterias.innerHTML += `
      <div class="item">
        <strong>${materia.nombre}</strong><br>
        Clave: ${materia.clave}<br>
        Créditos: ${materia.creditos}
        <div class="actions">
          <button class="edit-btn" onclick="editarMateria(${materia.id}, '${materia.nombre}', '${materia.clave}', ${materia.creditos})">Editar</button>
          <button class="delete-btn" onclick="eliminarMateria(${materia.id})">Eliminar</button>
        </div>
      </div>
    `;

        selectMateria.innerHTML += `<option value="${materia.id}">${materia.nombre} - ${materia.clave}</option>`;
    });
}

function editarMateria(id, nombre, clave, creditos) {
    materiaId.value = id;
    nombreMateria.value = nombre;
    claveMateria.value = clave;
    creditosMateria.value = creditos;
}

async function eliminarMateria(id) {
    if (!confirm('¿Deseas eliminar esta materia?')) return;

    await fetch(`${API_MATERIAS}/${id}`, { method: 'DELETE' });
    cargarMaterias();
    cargarInscripciones();
}


// =========================
// CRUD INSCRIPCIONES
// =========================
formInscripcion.addEventListener('submit', async (e) => {
    e.preventDefault();

    const data = {
        alumno_id: selectAlumno.value,
        materia_id: selectMateria.value
    };

    let url = API_INSCRIPCIONES;
    let method = 'POST';

    if (inscripcionId.value) {
        url = `${API_INSCRIPCIONES}/${inscripcionId.value}`;
        method = 'PUT';
    }

    const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });

    const result = await res.json();

    if (!res.ok) {
        alert(result.error || 'Ocurrió un error');
        return;
    }

    alert(result.message);
    formInscripcion.reset();
    inscripcionId.value = '';
    cargarInscripciones();
});

async function cargarInscripciones() {
    const res = await fetch(API_INSCRIPCIONES);
    const inscripciones = await res.json();

    listaInscripciones.innerHTML = '';

    inscripciones.forEach(ins => {
        listaInscripciones.innerHTML += `
      <div class="item">
        <strong>${ins.alumno}</strong> (${ins.matricula})<br>
        Materia: ${ins.materia} (${ins.clave})<br>
        Fecha: ${new Date(ins.fecha_inscripcion).toLocaleString()}
        <div class="actions">
          <button class="edit-btn" onclick="editarInscripcion(${ins.id}, ${ins.alumno_id}, ${ins.materia_id})">Editar</button>
          <button class="delete-btn" onclick="eliminarInscripcion(${ins.id})">Dar de baja</button>
        </div>
      </div>
    `;
    });
}

function editarInscripcion(id, alumno_id, materia_id) {
    inscripcionId.value = id;
    selectAlumno.value = alumno_id;
    selectMateria.value = materia_id;
}

async function eliminarInscripcion(id) {
    if (!confirm('¿Deseas dar de baja esta materia?')) return;

    await fetch(`${API_INSCRIPCIONES}/${id}`, { method: 'DELETE' });
    cargarInscripciones();
}


// =========================
// VER MATERIAS DE UN ALUMNO
// =========================
btnVerMaterias.addEventListener('click', async () => {
    const alumnoId = alumnoMateriasSelect.value;

    if (!alumnoId) {
        alert('Selecciona un alumno');
        return;
    }

    const res = await fetch(`/api/alumnos/${alumnoId}/materias`);
    const materias = await res.json();

    if (materias.length === 0) {
        materiasAlumno.innerHTML = `<div class="view-box">Este alumno no cursa materias.</div>`;
        return;
    }

    materiasAlumno.innerHTML = `
    <div class="view-box">
      ${materias.map(m => `
        <p><strong>${m.nombre}</strong> - ${m.clave} - ${m.creditos} créditos</p>
      `).join('')}
    </div>
  `;
});