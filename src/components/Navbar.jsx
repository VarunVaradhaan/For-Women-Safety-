import React from 'react';
import { Box, Flex, Button, useColorModeValue } from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';

function Navbar() {
  return (
    <Box bg={useColorModeValue('white', 'gray.900')} px={4} shadow="sm">
      <Flex h={16} alignItems="center" justifyContent="space-between">
        <Flex gap={4}>
          <Button as={RouterLink} to="/" variant="ghost" colorScheme="pink">
            Home
          </Button>
          <Button as={RouterLink} to="/contacts" variant="ghost" colorScheme="pink">
            Contacts
          </Button>
          <Button as={RouterLink} to="/resources" variant="ghost" colorScheme="pink">
            Resources
          </Button>
          <Button as={RouterLink} to="/settings" variant="ghost" colorScheme="pink">
            Settings
          </Button>
        </Flex>
      </Flex>
    </Box>
  );
}

export default Navbar;