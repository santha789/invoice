import { Box, Avatar, Typography, IconButton, Tooltip, useMediaQuery } from '@mui/material';
import { useSelector } from '@/store/hooks';
import { IconPower } from '@tabler/icons-react';
import { AppState } from '@/store/store';
import Link from 'next/link';
import { useLogout } from "@/app/guards/useLogout"; // ⬅️ tambahkan

export const Profile = () => {
  const customizer = useSelector((state: AppState) => state.customizer);
  const lgUp = useMediaQuery((theme: any) => theme.breakpoints.up('lg'));
  const hideMenu = lgUp ? customizer.isCollapse && !customizer.isSidebarHover : '';
  const logout = useLogout();
  return (
    <Box
      display={'flex'}
      alignItems="center"
      gap={2}
      sx={{ m: 3, p: 2, bgcolor: `${'secondary.light'}` }}
    >
      {!hideMenu ? (
        <>
          <Avatar alt="Remy Sharp" src={"/images/profile/user-1.jpg"} sx={{height: 40, width: 40}} />

          <Box>
            <Typography variant="h6">Mathew</Typography>
            <Typography variant="caption">Designer</Typography>
          </Box>
          <Box sx={{ ml: 'auto' }}>
  <Tooltip title="Logout" placement="top">
    <IconButton
      color="primary"
      onClick={logout}   // ⬅️ panggil logout
      aria-label="logout"
      size="small"
    >
      <IconPower size="20" />
    </IconButton>
          </Tooltip>  <Tooltip title="Logout" placement="top">
            <IconButton
              color="primary"
              onClick={logout}   // ⬅️ panggil logout
              aria-label="logout"
              size="small"
            >
              <IconPower size="20" />
            </IconButton>
          </Tooltip>
          </Box>
        </>
      ) : (
        ''
      )}
    </Box>
  );
};
