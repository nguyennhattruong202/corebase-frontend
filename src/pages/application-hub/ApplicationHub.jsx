// src/pages/application-hub/ApplicationHub.jsx
import { Box, Typography } from '@mui/material';
import AppGrid from '../../components/application/AppGrid';

const ApplicationHub = () => {
  return (
    <Box>
      <Box mb={4}>
        <Typography variant="h5" fontWeight={500} gutterBottom>
          Application hub
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Chọn module bạn muốn sử dụng
        </Typography>
      </Box>

      <AppGrid />
    </Box>
  );
};

export default ApplicationHub;