import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function ReportList() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchReports = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/reports');
      setReports(data);
    } catch (err) {
      console.error(err);
    } finally { setLoading(false); }
  };

  useEffect(() => { fetchReports(); }, []);

  return (
    <div>
      <h3>Lecture Reports</h3>
      {loading ? <p>Loading...</p> : (
        <div className="table-responsive">
          <table className="table table-striped">
            <thead>
              <tr>
                <th>Date</th><th>Course</th><th>Code</th><th>Lecturer</th><th>Present</th><th>Registered</th><th>Topic</th>
              </tr>
            </thead>
            <tbody>
              {reports.map(r => (
                <tr key={r.id}>
                  <td>{new Date(r.date_of_lecture).toLocaleDateString()}</td>
                  <td>{r.course_name}</td>
                  <td>{r.course_code}</td>
                  <td>{r.lecturer_name}</td>
                  <td>{r.actual_students_present}</td>
                  <td>{r.total_registered_students}</td>
                  <td style={{maxWidth: 300}}>{r.topic_taught?.slice(0, 80)}{r.topic_taught?.length > 80 ? '...' : ''}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
