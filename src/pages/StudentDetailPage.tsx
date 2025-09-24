// src/pages/StudentDetailPage.tsx

import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { Container, Typography, Box, List, ListItem, ListItemText, CircularProgress, Divider } from '@mui/material';
import CreateProgressReportForm from '../CreateProgressReportForm'; // We will create this next

type Student = { id: number; name: string; medical_notes: string; };
type TherapySession = { id: number; session_date: string; notes: string; };
type ProgressReport = { id: number; report_date: string; summary: string; };

function StudentDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [student, setStudent] = useState<Student | null>(null);
  const [sessions, setSessions] = useState<TherapySession[]>([]);
  const [reports, setReports] = useState<ProgressReport[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const config = { headers: { Authorization: `Bearer ${token}` } };

    const fetchStudentData = async () => {
      try {
        const studentRes = await axios.get(`http://localhost:3000/students/${id}`, config);
        setStudent(studentRes.data);

        const therapyRes = await axios.get(`http://localhost:3000/therapy/student/${id}`, config);
        setSessions(therapyRes.data);

        const progressRes = await axios.get(`http://localhost:3000/progress-reports/student/${id}`, config);
        setReports(progressRes.data);

      } catch (error) {
        console.error("Failed to fetch student data", error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchStudentData();
    }
  }, [id]);

  if (loading) {
    return <CircularProgress />;
  }
  if (!student) {
    return <Typography>Student not found.</Typography>;
  }

  return (
    <Container maxWidth="md">
      <Box sx={{ my: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          {student.name}
        </Typography>
        <Typography variant="body1"><strong>Medical Notes:</strong> {student.medical_notes}</Typography>
        
        <Divider sx={{ my: 3 }} />

        <Typography variant="h5" component="h2" gutterBottom>Therapy Sessions</Typography>
        <List>
          {sessions.map(session => (
            <ListItem key={session.id}>
              <ListItemText 
                primary={`Date: ${new Date(session.session_date).toLocaleDateString()}`}
                secondary={session.notes}
              />
            </ListItem>
          ))}
        </List>

        <Divider sx={{ my: 3 }} />

        <Typography variant="h5" component="h2" gutterBottom>Progress Reports</Typography>
        <List>
          {reports.map(report => (
            <ListItem key={report.id}>
              <ListItemText 
                primary={`Date: ${new Date(report.report_date).toLocaleDateString()}`}
                secondary={report.summary}
              />
            </ListItem>
          ))}
        </List>
        
        <CreateProgressReportForm studentId={student.id} />
      </Box>
    </Container>
  );
}

export default StudentDetailPage;