'use client';

import React from 'react';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Tooltip from '@mui/material/Tooltip';
import IconResolver from './IconResolver';
import { ServiceItem } from '../config/services';
import { useNetworkMode } from '../context/NetworkContext';

interface ServiceCardProps {
  item: ServiceItem;
}

export default function ServiceCard({ item }: ServiceCardProps) {
  const { networkMode } = useNetworkMode();

  let targetUrl = item.url;
  let chipLabel = 'Universal';
  let chipColor: 'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning' = 'default';

  if (networkMode === 'internal') {
    if (item.internalUrl) {
      targetUrl = item.internalUrl;
      chipLabel = 'Internal';
      chipColor = 'success';
    } else if (item.url) {
      targetUrl = item.url;
    } else if (item.externalUrl) {
       targetUrl = undefined;
       chipLabel = 'External Only';
       chipColor = 'warning';
    }
  } else {
    if (item.externalUrl) {
      targetUrl = item.externalUrl;
      chipLabel = 'External';
      chipColor = 'info';
    } else if (item.url) {
       targetUrl = item.url;
    } else if (item.internalUrl) {
       targetUrl = undefined;
       chipLabel = 'Internal Only';
       chipColor = 'error';
    }
  }

  const isDisabled = !targetUrl;

  return (
    <Card 
      sx={{ 
        height: '100%', 
        display: 'flex', 
        flexDirection: 'column',
        opacity: isDisabled ? 0.6 : 1,
        transition: 'all 0.3s ease-in-out'
      }}
    >
      <CardActionArea 
        component={isDisabled ? 'div' : 'a'} 
        href={targetUrl} 
        target="_blank" 
        rel="noopener noreferrer"
        disabled={isDisabled}
        sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'flex-start' }}
      >
        <CardContent sx={{ width: '100%' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Box sx={{ 
              p: 1, 
              borderRadius: 2, 
              bgcolor: 'action.selected',
              color: 'primary.main',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <IconResolver name={item.name} icon={item.icon} logo={item.logo} />
            </Box>
            <Chip 
              label={chipLabel} 
              size="small" 
              color={chipColor}
              variant="outlined"
            />
          </Box>
          
          <Typography gutterBottom variant="h6" component="div" noWrap>
            {item.name}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1, minHeight: '1.5em' }}>
            {item.description}
          </Typography>
          
          <Tooltip title={targetUrl || 'Not available in this network mode'}>
            <Typography 
                variant="caption" 
                color="text.disabled" 
                sx={{ 
                    display: 'block', 
                    fontFamily: 'monospace',
                    bgcolor: 'action.hover',
                    p: 0.5,
                    borderRadius: 1,
                    width: '100%'
                }} 
                noWrap
            >
                {targetUrl || '---'}
            </Typography>
          </Tooltip>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
