import React, { useState } from 'react';
import { AppBar, Toolbar, Typography, Button, IconButton, Drawer, List, ListItem, ListItemText, ListItemIcon } from '@mui/material';
import { Link } from 'react-router-dom';
import MenuIcon from '@mui/icons-material/Menu';
import HomeIcon from '@mui/icons-material/Home';
import ScheduleIcon from '@mui/icons-material/Schedule';
import RouteIcon from '@mui/icons-material/Map';
import AdminIcon from '@mui/icons-material/AdminPanelSettings';

const Navbar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const toggleDrawer = (open) => (event) => {
    if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
      return;
    }
    setDrawerOpen(open);
  };

  const list = () => (
    <List>
      <ListItem button component={Link} to="/" onClick={toggleDrawer(false)}>
        <ListItemIcon><HomeIcon /></ListItemIcon>
        <ListItemText primary="Home" />
      </ListItem>
      <ListItem button component={Link} to="/servicio" onClick={toggleDrawer(false)}>
        <ListItemIcon><ScheduleIcon /></ListItemIcon>
        <ListItemText primary="Horarios" />
      </ListItem>
      <ListItem button component={Link} to="/routes" onClick={toggleDrawer(false)}>
        <ListItemIcon><RouteIcon /></ListItemIcon>
        <ListItemText primary="Rutas" />
      </ListItem>
      <ListItem button component={Link} to="/login" onClick={toggleDrawer(false)}>
        <ListItemIcon><AdminIcon /></ListItemIcon>
        <ListItemText primary="Administrador" />
      </ListItem>
    </List>
  );

  return (
    <div>
      <AppBar position="static" color="primary">
        <Toolbar>
          <IconButton
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ display: { xs: 'block', sm: 'none' } }}
            onClick={toggleDrawer(true)}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            miGestión
          </Typography>
          <div sx={{ display: { xs: 'none', sm: 'block' } }}>
            <Button color="inherit" component={Link} to="/">
              Home
            </Button>
            <Button color="inherit" component={Link} to="/servicio">
              Horarios
            </Button>
            <Button color="inherit" component={Link} to="/routes">
              Rutas
            </Button>
            <Button color="inherit" component={Link} to="/login">
              Administrador
            </Button>
          </div>
        </Toolbar>
      </AppBar>
      <Drawer anchor="left" open={drawerOpen} onClose={toggleDrawer(false)}>
        {list()}
      </Drawer>
    </div>
  );
};

export default Navbar;
