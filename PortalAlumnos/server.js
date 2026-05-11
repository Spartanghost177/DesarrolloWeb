const express = require('express');
const path = require('path');
const db = require('./db');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));


// =========================
// CRUD ALUMNOS
// =========================

// Obtener todos los alumnos
app.get('/api/alumnos', (req, res) => {
    db.query('SELECT * FROM alumnos ORDER BY id DESC', (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// Crear alumno
app.post('/api/alumnos', (req, res) => {
    const { nombre, matricula, carrera } = req.body;

    if (!nombre || !matricula || !carrera) {
        return res.status(400).json({ error: 'Todos los campos son obligatorios' });
    }

    const sql = 'INSERT INTO alumnos (nombre, matricula, carrera) VALUES (?, ?, ?)';
    db.query(sql, [nombre, matricula, carrera], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Alumno agregado correctamente', id: result.insertId });
    });
});

// Actualizar alumno
app.put('/api/alumnos/:id', (req, res) => {
    const { id } = req.params;
    const { nombre, matricula, carrera } = req.body;

    const sql = 'UPDATE alumnos SET nombre = ?, matricula = ?, carrera = ? WHERE id = ?';
    db.query(sql, [nombre, matricula, carrera, id], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Alumno actualizado correctamente' });
    });
});

// Eliminar alumno
app.delete('/api/alumnos/:id', (req, res) => {
    const { id } = req.params;

    db.query('DELETE FROM alumnos WHERE id = ?', [id], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Alumno eliminado correctamente' });
    });
});


// =========================
// CRUD MATERIAS
// =========================

// Obtener todas las materias
app.get('/api/materias', (req, res) => {
    db.query('SELECT * FROM materias ORDER BY id DESC', (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// Crear materia
app.post('/api/materias', (req, res) => {
    const { nombre, clave, creditos } = req.body;

    if (!nombre || !clave || !creditos) {
        return res.status(400).json({ error: 'Todos los campos son obligatorios' });
    }

    const sql = 'INSERT INTO materias (nombre, clave, creditos) VALUES (?, ?, ?)';
    db.query(sql, [nombre, clave, creditos], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Materia agregada correctamente', id: result.insertId });
    });
});

// Actualizar materia
app.put('/api/materias/:id', (req, res) => {
    const { id } = req.params;
    const { nombre, clave, creditos } = req.body;

    const sql = 'UPDATE materias SET nombre = ?, clave = ?, creditos = ? WHERE id = ?';
    db.query(sql, [nombre, clave, creditos, id], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Materia actualizada correctamente' });
    });
});

// Eliminar materia
app.delete('/api/materias/:id', (req, res) => {
    const { id } = req.params;

    db.query('DELETE FROM materias WHERE id = ?', [id], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Materia eliminada correctamente' });
    });
});


// =========================
// CRUD INSCRIPCIONES
// =========================

// Obtener todas las inscripciones
app.get('/api/inscripciones', (req, res) => {
    const sql = `
    SELECT 
      inscripciones.id,
      alumnos.nombre AS alumno,
      alumnos.matricula,
      materias.nombre AS materia,
      materias.clave,
      inscripciones.fecha_inscripcion,
      alumnos.id AS alumno_id,
      materias.id AS materia_id
    FROM inscripciones
    INNER JOIN alumnos ON inscripciones.alumno_id = alumnos.id
    INNER JOIN materias ON inscripciones.materia_id = materias.id
    ORDER BY inscripciones.id DESC
  `;

    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// Crear inscripción
app.post('/api/inscripciones', (req, res) => {
    const { alumno_id, materia_id } = req.body;

    if (!alumno_id || !materia_id) {
        return res.status(400).json({ error: 'Alumno y materia son obligatorios' });
    }

    const sql = 'INSERT INTO inscripciones (alumno_id, materia_id) VALUES (?, ?)';
    db.query(sql, [alumno_id, materia_id], (err, result) => {
        if (err) {
            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(400).json({ error: 'El alumno ya está inscrito en esta materia' });
            }
            return res.status(500).json({ error: err.message });
        }

        res.json({ message: 'Inscripción realizada correctamente', id: result.insertId });
    });
});

// Actualizar inscripción
app.put('/api/inscripciones/:id', (req, res) => {
    const { id } = req.params;
    const { alumno_id, materia_id } = req.body;

    const sql = 'UPDATE inscripciones SET alumno_id = ?, materia_id = ? WHERE id = ?';
    db.query(sql, [alumno_id, materia_id, id], (err) => {
        if (err) {
            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(400).json({ error: 'Ya existe esa inscripción' });
            }
            return res.status(500).json({ error: err.message });
        }
        res.json({ message: 'Inscripción actualizada correctamente' });
    });
});

// Eliminar inscripción (dar de baja materia)
app.delete('/api/inscripciones/:id', (req, res) => {
    const { id } = req.params;

    db.query('DELETE FROM inscripciones WHERE id = ?', [id], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Materia dada de baja correctamente' });
    });
});

// Ver materias que cursa un alumno específico
app.get('/api/alumnos/:id/materias', (req, res) => {
    const { id } = req.params;

    const sql = `
    SELECT materias.id, materias.nombre, materias.clave, materias.creditos
    FROM inscripciones
    INNER JOIN materias ON inscripciones.materia_id = materias.id
    WHERE inscripciones.alumno_id = ?
  `;

    db.query(sql, [id], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});


app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});