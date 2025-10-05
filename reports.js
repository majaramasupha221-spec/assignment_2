const express = require('express');
const router = express.Router();
const pool = require('../db');
const auth = require('../middleware/auth');

// Create report
router.post('/', auth, async (req, res) => {
  try {
    const {
      faculty_name, class_name, week_of_reporting,
      date_of_lecture, course_name, course_code,
      lecturer_name, actual_students_present, total_registered_students,
      venue, scheduled_time, topic_taught, learning_outcomes, recommendations
    } = req.body;

    const [result] = await pool.query(
      `INSERT INTO reports
      (faculty_name, class_name, week_of_reporting, date_of_lecture, course_name, course_code, lecturer_name, actual_students_present, total_registered_students, venue, scheduled_time, topic_taught, learning_outcomes, recommendations, created_by)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [faculty_name, class_name, week_of_reporting, date_of_lecture, course_name, course_code, lecturer_name, actual_students_present, total_registered_students, venue, scheduled_time, topic_taught, learning_outcomes, recommendations, req.user.id]
    );

    const insertId = result.insertId;
    const [rows] = await pool.query('SELECT * FROM reports WHERE id = ?', [insertId]);
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// List reports (with optional ?course= or ?lecturer=)
router.get('/', auth, async (req, res) => {
  try {
    const { course, lecturer } = req.query;
    let sql = 'SELECT * FROM reports';
    const params = [];
    const conditions = [];
    if (course) { conditions.push('course_name LIKE ?'); params.push('%' + course + '%'); }
    if (lecturer) { conditions.push('lecturer_name LIKE ?'); params.push('%' + lecturer + '%'); }
    if (conditions.length) sql += ' WHERE ' + conditions.join(' AND ');
    sql += ' ORDER BY date_of_lecture DESC LIMIT 100';
    const [rows] = await pool.query(sql, params);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single report
router.get('/:id', auth, async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM reports WHERE id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: 'Not found' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update report
router.put('/:id', auth, async (req, res) => {
  try {
    const id = req.params.id;
    const fields = req.body;
    const sets = [];
    const params = [];
    for (const k in fields) {
      sets.push(`${k} = ?`);
      params.push(fields[k]);
    }
    if (!sets.length) return res.status(400).json({ message: 'No fields' });
    params.push(id);
    await pool.query(`UPDATE reports SET ${sets.join(', ')} WHERE id = ?`, params);
    const [rows] = await pool.query('SELECT * FROM reports WHERE id = ?', [id]);
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete report
router.delete('/:id', auth, async (req, res) => {
  try {
    await pool.query('DELETE FROM reports WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
