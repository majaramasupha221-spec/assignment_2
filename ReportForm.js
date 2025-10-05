import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function ReportForm() {
  const nav = useNavigate();
  const [form, setForm] = useState({
    faculty_name: '',
    class_name: '',
    week_of_reporting: '',
    date_of_lecture: '',
    course_name: '',
    course_code: '',
    lecturer_name: '',
    actual_students_present: '',
    total_registered_students: '',
    venue: '',
    scheduled_time: '',
    topic_taught: '',
    learning_outcomes: '',
    recommendations: ''
  });
  const [err, setErr] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/reports', form);
      nav('/reports');
    } catch (err) {
      setErr(err?.response?.data?.message || 'Submit failed');
    }
  };

  return (
    <div className="col-md-10 mx-auto">
      <h3>New Lecture Report</h3>
      {err && <div className="alert alert-danger">{err}</div>}
      <form onSubmit={submit}>
        <div className="row">
          <div className="col-md-4 mb-2">
            <label>Faculty Name</label>
            <input name="faculty_name" className="form-control" value={form.faculty_name} onChange={handleChange} />
          </div>
          <div className="col-md-4 mb-2">
            <label>Class Name</label>
            <input name="class_name" className="form-control" value={form.class_name} onChange={handleChange} />
          </div>
          <div className="col-md-4 mb-2">
            <label>Week of Reporting</label>
            <input name="week_of_reporting" className="form-control" value={form.week_of_reporting} onChange={handleChange} />
          </div>
        </div>

        <div className="row">
          <div className="col-md-4 mb-2">
            <label>Date of Lecture</label>
            <input name="date_of_lecture" type="date" className="form-control" value={form.date_of_lecture} onChange={handleChange} />
          </div>
          <div className="col-md-4 mb-2">
            <label>Course Name</label>
            <input name="course_name" className="form-control" value={form.course_name} onChange={handleChange} />
          </div>
          <div className="col-md-4 mb-2">
            <label>Course Code</label>
            <input name="course_code" className="form-control" value={form.course_code} onChange={handleChange} />
          </div>
        </div>

        <div className="row">
          <div className="col-md-4 mb-2">
            <label>Lecturer's Name</label>
            <input name="lecturer_name" className="form-control" value={form.lecturer_name} onChange={handleChange} />
          </div>
          <div className="col-md-4 mb-2">
            <label>Actual Students Present</label>
            <input name="actual_students_present" type="number" className="form-control" value={form.actual_students_present} onChange={handleChange} />
          </div>
          <div className="col-md-4 mb-2">
            <label>Total Registered Students</label>
            <input name="total_registered_students" type="number" className="form-control" value={form.total_registered_students} onChange={handleChange} />
          </div>
        </div>

        <div className="mb-2"><label>Venue</label><input name="venue" className="form-control" value={form.venue} onChange={handleChange} /></div>
        <div className="mb-2"><label>Scheduled Lecture Time</label><input name="scheduled_time" className="form-control" value={form.scheduled_time} onChange={handleChange} /></div>
        <div className="mb-2"><label>Topic Taught</label><textarea name="topic_taught" className="form-control" value={form.topic_taught} onChange={handleChange} /></div>
        <div className="mb-2"><label>Learning Outcomes</label><textarea name="learning_outcomes" className="form-control" value={form.learning_outcomes} onChange={handleChange} /></div>
        <div className="mb-2"><label>Lecturer's Recommendations</label><textarea name="recommendations" className="form-control" value={form.recommendations} onChange={handleChange} /></div>

        <button className="btn btn-primary">Submit Report</button>
      </form>
    </div>
  );
}
