import { Box, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const TasksPage = () => {
  const navigate = useNavigate();

  return (
    <Box>
      <Button variant="text" onClick={() => navigate('/')} sx={{ mb: 2 }}>
        ← Quay lại hub
      </Button>
      <Typography variant="h5" fontWeight={500}>
        Công việc
      </Typography>
      <Typography color="text.secondary" mt={1}>
        Module đang được xây dựng...
      </Typography>
    </Box>
  );
};

export default TasksPage;