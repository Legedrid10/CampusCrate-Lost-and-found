// src/components/layout/Header.js
import { useState, useEffect } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { AppBar, Toolbar, Typography, Button, Box, IconButton, Avatar, Menu, MenuItem, Divider } from '@mui/material';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import LogoutIcon from '@mui/icons-material/Logout';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
//import LogoutIcon from '@mui/icons-material/Logout';
//import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';


const Header = ({ userInfo, setUserInfo }) => {
    

    return (<div>
        header!!
    </div>)
}
export default Header;
