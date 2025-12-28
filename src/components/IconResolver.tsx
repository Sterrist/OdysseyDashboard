import React from 'react';
import DownloadIcon from '@mui/icons-material/Download';
import MovieIcon from '@mui/icons-material/Movie';
import StorageIcon from '@mui/icons-material/Storage';
import SettingsIcon from '@mui/icons-material/Settings';
import LinkIcon from '@mui/icons-material/Link';
import CloudIcon from '@mui/icons-material/Cloud';
import RouterIcon from '@mui/icons-material/Router';
import PlayCircleIcon from '@mui/icons-material/PlayCircle';
import SearchIcon from '@mui/icons-material/Search';
import VisibilityIcon from '@mui/icons-material/Visibility';
import DnsIcon from '@mui/icons-material/Dns';
import Box from '@mui/material/Box';

const muiIcons: { [key: string]: React.ReactNode } = {
  Download: <DownloadIcon />,
  Movie: <MovieIcon />,
  Storage: <StorageIcon />,
  Settings: <SettingsIcon />,
  Cloud: <CloudIcon />,
  Router: <RouterIcon />,
  PlayCircle: <PlayCircleIcon />,
  Search: <SearchIcon />,
  Visibility: <VisibilityIcon />,
  Dns: <DnsIcon />,
};

interface IconResolverProps {
  name: string;
  icon?: string;
  logo?: string;
}

export default function IconResolver({ name, icon, logo }: IconResolverProps) {
  if (logo) {
    return (
      <Box
        component="img"
        src={logo}
        alt={name}
        sx={{ 
          width: 32, 
          height: 32, 
          objectFit: 'contain',
          display: 'block' 
        }}
        onError={(e: any) => {
           e.target.style.display = 'none';
        }}
      />
    );
  }

  if (icon && muiIcons[icon]) {
    return muiIcons[icon];
  }

  const n = name.toLowerCase();
  if (n.includes('torrent') || n.includes('qbittorrent')) return <DownloadIcon />;
  if (n.includes('sonarr') || n.includes('radarr') || n.includes('jackett')) return <DownloadIcon />;
  if (n.includes('jellyfin') || n.includes('jellyseerr')) return <MovieIcon />;
  if (n.includes('nextcloud')) return <CloudIcon />;
  if (n.includes('portainer')) return <DnsIcon />;
  
  return <LinkIcon />;
}
