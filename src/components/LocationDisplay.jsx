import React from 'react';
import { Box, Text } from '@chakra-ui/react';

const LocationDisplay = ({ location }) => {
  if (!location) return null;
  
  return (
    <Box p={5} shadow="md" borderWidth="1px" borderRadius="md">
      <Text fontSize="lg">Latitude: {location.latitude}</Text>
      <Text fontSize="lg">Longitude: {location.longitude}</Text>
    </Box>
  );
};

export default LocationDisplay;