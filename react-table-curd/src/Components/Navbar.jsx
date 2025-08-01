import React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {

const navigate = useNavigate()


  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" color="primary">
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          {/* Logo or title */}
          <Typography variant="h4" component="div">
          Manage Employees
          </Typography>

          {/* Action buttons */}
          <Box>
           
            <Button onClick={()=>navigate("/adduser")} startIcon={<AddCircleIcon/>} color="inherit" variant="outlined">
              Add New
            </Button>
          </Box>
        </Toolbar>
      </AppBar>
    </Box>
  );
};

export default Navbar;