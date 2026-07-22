import { Box, Typography } from "@mui/material";

const ApplicationHub = () => {
  return (
    <Box>
      <Typography variant="h4" fontWeight={700}>
        Application Hub
      </Typography>

      <Typography color="text.secondary" sx={{ mt: 1 }}>
        Chào mừng bạn đến với Corebase.
      </Typography>
    </Box>
  );
};

export default ApplicationHub;