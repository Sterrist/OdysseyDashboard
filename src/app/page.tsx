'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import SearchIcon from '@mui/icons-material/Search';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import LanIcon from '@mui/icons-material/Lan';
import PublicIcon from '@mui/icons-material/Public';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Tooltip from '@mui/material/Tooltip';
import CircularProgress from '@mui/material/CircularProgress';
import Alert from '@mui/material/Alert';
import { useTheme } from '@mui/material/styles';

import { useColorMode } from '@/theme/ThemeRegistry';
import { useNetworkMode } from '@/context/NetworkContext';
import { DashboardConfig, defaultConfig } from '@/config/services';
import ServiceCard from '@/components/ServiceCard';

export default function Home() {
  const theme = useTheme();
  const colorMode = useColorMode();
  const { networkMode, setNetworkMode, isAutoDetected } = useNetworkMode();
  
  const [config, setConfig] = useState<DashboardConfig>(defaultConfig);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchConfig = async () => {
      try {
        const response = await fetch('/config.json');
        if (!response.ok) {
          throw new Error('Failed to load configuration file');
        }
        const data = await response.json();
        setConfig(data);
      } catch (err: any) {
        console.error('Error loading config:', err);
        setError(err.message || 'Failed to load configuration');
      } finally {
        setLoading(false);
      }
    };

    fetchConfig();
  }, []);

  const filteredServices = useMemo(() => {
    if (!config.services) return [];
    if (!searchQuery) return config.services;

    const lowerQuery = searchQuery.toLowerCase();
    
    return config.services.map((group) => {
      const filteredItems = group.items.filter((item) => 
        item.name.toLowerCase().includes(lowerQuery) ||
        (item.url && item.url.toLowerCase().includes(lowerQuery)) ||
        (item.internalUrl && item.internalUrl.toLowerCase().includes(lowerQuery)) ||
        (item.externalUrl && item.externalUrl.toLowerCase().includes(lowerQuery)) ||
        (item.description && item.description.toLowerCase().includes(lowerQuery))
      );
      
      return {
        ...group,
        items: filteredItems
      };
    }).filter(group => group.items.length > 0);
  }, [searchQuery, config.services]);

  const handleNetworkChange = (
    event: React.MouseEvent<HTMLElement>,
    newMode: 'internal' | 'external' | null,
  ) => {
    if (newMode !== null) {
      setNetworkMode(newMode);
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', bgcolor: 'background.default' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', pb: 8 }}>
      <Box sx={{ 
        py: 4, 
        px: 2, 
        bgcolor: 'background.paper', 
        borderBottom: 1, 
        borderColor: 'divider',
        mb: 4,
        position: 'sticky',
        top: 0,
        zIndex: 1100,
        boxShadow: theme.shadows[2]
      }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
            <Box>
                <Typography variant="h4" component="h1" fontWeight="bold" color="primary">
                  {config.title}
                </Typography>
                <Typography variant="subtitle1" color="text.secondary">
                  {config.subtitle} • {networkMode === 'internal' ? 'LAN' : 'WAN'}
                </Typography>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexGrow: 1, justifyContent: 'flex-end' }}>
              <TextField
                variant="outlined"
                placeholder="Search services..."
                size="small"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                sx={{ maxWidth: 300, width: '100%' }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }}
              />

              <ToggleButtonGroup
                value={networkMode}
                exclusive
                onChange={handleNetworkChange}
                aria-label="network mode"
                size="small"
              >
                <ToggleButton value="internal" aria-label="internal network">
                  <Tooltip title="Internal (LAN)">
                    <LanIcon />
                  </Tooltip>
                </ToggleButton>
                <ToggleButton value="external" aria-label="external network">
                   <Tooltip title="External (WAN)">
                    <PublicIcon />
                   </Tooltip>
                </ToggleButton>
              </ToggleButtonGroup>

              <IconButton onClick={colorMode.toggleColorMode} color="inherit">
                {theme.palette.mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
              </IconButton>
            </Box>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg">
        {error && (
          <Alert severity="error" sx={{ mb: 4 }}>
            {error}
          </Alert>
        )}

        {filteredServices.length === 0 && !loading && !error ? (
          <Box sx={{ textAlign: 'center', py: 8 }}>
             <Typography variant="h5" color="text.secondary">
               No services found matching "{searchQuery}"
             </Typography>
          </Box>
        ) : (
          filteredServices.map((group) => (
            <Box key={group.groupName} sx={{ mb: 6 }}>
              <Typography 
                variant="h5" 
                gutterBottom 
                sx={{ 
                  mb: 3, 
                  pl: 2, 
                  borderLeft: 4, 
                  borderColor: 'primary.main',
                  fontWeight: 500
                }}
              >
                {group.groupName}
              </Typography>
              <Grid container spacing={3}>
                {group.items.map((item) => (
                  <Grid key={item.name + (item.url || '')} size={{ xs: 12, sm: 6, md: 4 }}>
                    <ServiceCard item={item} />
                  </Grid>
                ))}
              </Grid>
            </Box>
          ))
        )}
      </Container>
    </Box>
  );
}
