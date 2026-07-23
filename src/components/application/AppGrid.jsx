import { Grid, Typography, Box } from '@mui/material';
import AppCard from './AppCard';
import { APP_STATUS, APPS } from '../../constants/apps';
import { APP_ICONS } from "../../config/appIcons";

const AppGrid = () => {
  const activeApps = APPS.filter((app) => app.status === APP_STATUS.ACTIVE);
  const comingSoonApps = APPS.filter((app) => app.status === APP_STATUS.COMING_SOON);

  return (
    <Box>
      {/* Active apps */}
      <Typography variant="overline" color="text.secondary" display="block" mb={1}>
        Đang hoạt động
      </Typography>
      <Grid container spacing={2} mb={4}>
        {activeApps.map((app) => {
          const Icon = APP_ICONS[app.icon];
          return (
            <Grid key={app.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
              <AppCard app={app} icon={Icon} />
            </Grid>
          )
        })}
      </Grid>

      {/* Coming soon */}
      {comingSoonApps.length > 0 && (
        <>
          <Typography variant="overline" color="text.secondary" display="block" mb={1}>
            Sắp ra mắt
          </Typography>
          <Grid container spacing={2}>
            {comingSoonApps.map((app) => {
              const Icon = APP_ICONS[app.icon];
              return (
                <Grid key={app.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                  <AppCard app={app} icon={Icon} />
                </Grid>
              )
            })}
          </Grid>
        </>
      )}
    </Box>
  );
};

export default AppGrid;