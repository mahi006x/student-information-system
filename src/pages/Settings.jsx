import { useState } from "react";
import MainLayout from "../layouts/MainLayout";

import {
  Typography,
  Paper,
  Grid,
  Switch,
  FormControlLabel,
  Divider,
  Button,
  TextField,
} from "@mui/material";

export default function Settings() {

  const [darkMode, setDarkMode] = useState(false);

  const [emailNotification, setEmailNotification] = useState(true);

  const [smsNotification, setSmsNotification] = useState(false);

  return (
    <MainLayout>

      <Typography
        variant="h4"
        fontWeight="bold"
        mb={3}
      >
        Settings
      </Typography>

      <Paper
        elevation={3}
        sx={{ p: 4 }}
      >

        <Typography variant="h6">
          User Preferences
        </Typography>

        <Divider sx={{ my: 2 }} />

        <Grid container spacing={3}>

          <Grid item xs={12}>

            <FormControlLabel
              control={
                <Switch
                  checked={darkMode}
                  onChange={() =>
                    setDarkMode(!darkMode)
                  }
                />
              }
              label="Enable Dark Mode"
            />

          </Grid>

          <Grid item xs={12}>

            <FormControlLabel
              control={
                <Switch
                  checked={emailNotification}
                  onChange={() =>
                    setEmailNotification(
                      !emailNotification
                    )
                  }
                />
              }
              label="Email Notifications"
            />

          </Grid>

          <Grid item xs={12}>

            <FormControlLabel
              control={
                <Switch
                  checked={smsNotification}
                  onChange={() =>
                    setSmsNotification(
                      !smsNotification
                    )
                  }
                />
              }
              label="SMS Notifications"
            />

          </Grid>

          <Grid item xs={12} md={6}>

            <TextField
              fullWidth
              label="Change Password"
              type="password"
            />

          </Grid>

          <Grid item xs={12} md={6}>

            <TextField
              fullWidth
              label="Confirm Password"
              type="password"
            />

          </Grid>

          <Grid item xs={12}>

            <Button
              variant="contained"
              size="large"
            >
              Save Settings
            </Button>

          </Grid>

        </Grid>

      </Paper>

    </MainLayout>
  );
}