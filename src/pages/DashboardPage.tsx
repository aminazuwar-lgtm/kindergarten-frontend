// src/pages/DashboardPage.tsx

import { useState } from 'react';
import axios from 'axios';
import CreateStudentForm from '../CreateStudentForm';
import { Link } from 'react-router-dom';
import { Container, Typography, Button, List, ListItem, ListItemText, Box } from '@mui/material';

type Student = {
  id: number;
  name: string;
};

function DashboardPage() {
  const [students, setStudents] = useState<Student[]>([]);

  const fetchStudents = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('You are not logged in!');
      return;
    }
    try {
      const response = await axios.get('http://localhost:3000/students', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setStudents(response.data);
    } catch (error) {
      alert('Failed to fetch students.');
    }
  };

  return (
    <Container maxWidth="md">
      <Box sx={{ my: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Student Dashboard
        </Typography>
        <Button variant="contained" onClick={fetchStudents} sx={{ mb: 2 }}>
          Fetch Students
        </Button>
        <List>
          {students.map((student) => (
            <ListItem key={student.id} component={Link} to={`/students/${student.id}`} button>
              <ListItemText primary={student.name} />
            </ListItem>
          ))}
        </List>
        <CreateStudentForm />
      </Box>
    </Container>
  );
}

export default DashboardPage;