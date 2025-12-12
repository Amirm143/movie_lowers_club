
//mui imports
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';

import Link from "next/link";
import { DarkMode } from '@mui/icons-material';
import { useState } from 'react';
import { CssBaseline, ThemeProvider } from '@mui/material';
import { Darktheme, theme } from '@/styles/mui/theme';

export default function MyAppBar() {
const[CurrentTheme, setCurrentTheme] = useState("dark");

  return (
    <Box>
    <>
    <ThemeProvider theme={CurrentTheme === "dark" ? Darktheme : theme}>
<CssBaseline/>
      
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            News
          </Typography>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
            onClick={()=>setCurrentTheme(CurrentTheme == "dark" ? "light" : "dark")}
          >
            <DarkMode />
          </IconButton>
          <Link href="/">
          <Button color="inherit">Login</Button>
          </Link>
          <Link href="/blog">
          <Button color="inherit">Blog</Button>
          </Link>
        </Toolbar>
      </AppBar>
    </Box>
    
 </ThemeProvider>
    
    </>
    </Box>
  );
}
