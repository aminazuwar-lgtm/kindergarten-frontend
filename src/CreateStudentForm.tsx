// src/CreateStudentForm.tsx
import { useState, useEffect } from 'react';
import axios from 'axios';
import { Box, Button, TextField, Select, MenuItem, FormControl, InputLabel } from '@mui/material';

type User = {
  id: number;
  full_name: string;
};

function CreateStudentForm() {
  const [name, setName] = useState('');
  const [dob, setDob] = useState('');
  const [parentId, setParentId] = useState('');
  const [teacherId, setTeacherId] = useState('');
  const [parents, setParents] = useState<User[]>([]);
  const [teachers, setTeachers] = useState<User[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const parentRes = await axios.get('http://localhost:3000/users/parents', config);
      setParents(parentRes.data);
      const teacherRes = await axios.get('http://localhost:3000/users/teachers', config);
      setTeachers(teacherRes.data);
    };
    fetchData();
  }, []);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const token = localStorage.getItem('token');
    try {
      await axios.post(
        'http://localhost:3000/students',
        {
          name,
          date_of_birth: dob,
          parentId: parseInt(parentId),
          assignedTeacherId: parseInt(teacherId),
          medical_notes: 'None',
        },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      alert('Student created successfully!');
      setName(''); setDob(''); setParentId(''); setTeacherId('');
    } catch (error) {
      alert('Failed to create student.');
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3, border: '1px solid #ddd', p: 2, borderRadius: 1 }}>
      <Typography variant="h6" gutterBottom>
        Add New Student
      </Typography>
      <TextField label="Name" value={name} onChange={(e) => setName(e.target.value)} fullWidth required margin="normal" />
      <TextField type="date" value={dob} onChange={(e) => setDob(e.target.value)} fullWidth required margin="normal" InputLabelProps={{ shrink: true }} label="Date of Birth" />
      <FormControl fullWidth margin="normal" required>
        <InputLabel>Parent</InputLabel>
        <Select value={parentId} label="Parent" onChange={(e) => setParentId(e.target.value)}>
          {parents.map((parent) => (
            <MenuItem key={parent.id} value={parent.id}>{parent.full_name}</MenuItem>
          ))}
        </Select>
      </FormControl>
      <FormControl fullWidth margin="normal" required>
        <InputLabel>Teacher</InputLabel>
        <Select value={teacherId} label="Teacher" onChange={(e) => setTeacherId(e.target.value)}>
          {teachers.map((teacher) => (
            <MenuItem key={teacher.id} value={teacher.id}>{teacher.full_name}</MenuItem>
          ))}
        </Select>
      </FormControl>
      <Button type="submit" variant="contained" sx={{ mt: 2 }}>Add Student</Button>
    </Box>
  );
}

// You might need to add this import if you get an error on Typography
import { Typography } from '@mui/material';

export default CreateStudentForm;