// src/CreateProgressReportForm.tsx
import { useState } from 'react';
import axios from 'axios';
import { Box, Button, TextField, Typography } from '@mui/material';

interface CreateProgressReportFormProps {
  studentId: number;
}

function CreateProgressReportForm({ studentId }: CreateProgressReportFormProps) {
  const [summary, setSummary] = useState('');
  const [reportDate, setReportDate] = useState(new Date().toISOString().split('T')[0]); // Defaults to today

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const token = localStorage.getItem('token');
    try {
      await axios.post(
        'http://localhost:3000/progress-reports',
        {
          studentId: studentId,
          report_date: reportDate,
          summary: summary,
        },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      alert('Report submitted successfully!');
      setSummary('');
    } catch (error) {
      alert('Failed to submit report. Are you logged in as a teacher?');
      console.error(error);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3, border: '1px solid #ddd', p: 2, borderRadius: 1 }}>
      <Typography variant="h6" gutterBottom>
        Add New Progress Report
      </Typography>
      <TextField
        label="Report Date"
        type="date"
        value={reportDate}
        onChange={(e) => setReportDate(e.target.value)}
        fullWidth
        required
        margin="normal"
        InputLabelProps={{ shrink: true }}
      />
      <TextField
        label="Summary"
        value={summary}
        onChange={(e) => setSummary(e.target.value)}
        fullWidth
        required
        multiline
        rows={4}
        margin="normal"
      />
      <Button type="submit" variant="contained" sx={{ mt: 2 }}>Submit Report</Button>
    </Box>
  );
}

export default CreateProgressReportForm;