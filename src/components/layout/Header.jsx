import {
  AppBar,
  Avatar,
  Box,
  IconButton,
  Toolbar,
  Typography,
} from "@mui/material";
import NotificationsNoneOutlinedIcon from "@mui/icons-material/NotificationsNoneOutlined";

const Header = () => {
  return (
    <AppBar position="sticky" elevation={1} color="inherit">
      <Toolbar>
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          Corebase
        </Typography>

        <Box sx={{ flexGrow: 1 }} />

        <IconButton>
          <NotificationsNoneOutlinedIcon />
        </IconButton>

        <Avatar sx={{ ml: 2 }}>N</Avatar>
      </Toolbar>
    </AppBar>
  );
};

export default Header;