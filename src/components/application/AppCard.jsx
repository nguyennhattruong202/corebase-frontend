import { Box, Card, CardContent, Chip, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { APP_STATUS } from "../../constants/apps";

const AppCard = ({ app, icon: Icon }) => {
  const navigate = useNavigate();
  const isComingSoon = app.status === APP_STATUS.COMING_SOON;

  const handleClick = () => {
    if (isComingSoon) return;
    navigate(app.path);
  };

  return (
    <Card
      onClick={handleClick}
      sx={{
        cursor: isComingSoon ? "default" : "pointer",
        opacity: isComingSoon ? 0.6 : 1,
        transition: "transform 0.15s ease, box-shadow 0.15s ease",
        "&:hover": isComingSoon
          ? {}
          : {
            transform: "translateY(-2px)",
            boxShadow: 3,
          },
      }}
    >
      <CardContent sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
        <Box
          sx={{
            width: 48,
            height: 48,
            borderRadius: 2,
            backgroundColor: app.color,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "24px",
          }}
        >
          {Icon && (
            <Icon
              sx={{
                fontSize: 28,
                color: "primary.main",
              }}
            />
          )}
        </Box>

        <Box>
          <Typography variant="subtitle1" fontWeight={500}>
            {app.name}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {app.description}
          </Typography>
        </Box>

        {isComingSoon && (
          <Chip label="Sắp có" size="small" color="warning" variant="outlined" />
        )}
      </CardContent>
    </Card>
  );
};

export default AppCard;