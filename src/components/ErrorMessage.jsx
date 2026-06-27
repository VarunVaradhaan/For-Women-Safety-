import React from 'react';
import { Box, Text } from '@chakra-ui/react';

const ErrorMessage = ({ error }) => {
  if (!error) return null;

  return (
    <Box p={5} shadow="md" borderWidth="1px" borderRadius="md" bg="red.50">
      <Text color="red.500">{error}</Text>
    </Box>
  );
};

export default ErrorMessage;