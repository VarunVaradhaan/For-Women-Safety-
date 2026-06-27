import React from 'react';
import {
  VStack,
  Button,
  Heading,
  Text,
  useToast,
  Box,
  Container
} from '@chakra-ui/react';
import useLocation from '../hooks/useLocation';
import SOSButton from '../components/SOSButton';

function Home() {
  const toast = useToast();
  const { location, error, getLocation } = useLocation(toast);

  return (
    <Container maxW="container.md">
      <VStack spacing={6} align="stretch">
        <Heading size="lg" color="pink.500">For Women's Safety</Heading>
        
        <SOSButton />

        <Box p={5} shadow="md" borderWidth="1px" borderRadius="lg" bg="white">
          <VStack spacing={4}>
            <Text fontSize="lg" fontWeight="bold">Your Current Location</Text>
            <Button 
              colorScheme="pink" 
              onClick={getLocation}
              w="full"
            >
              Update Location
            </Button>
            {location && (
              <Text>
                Location tracked: {location.latitude}, {location.longitude}
              </Text>
            )}
            {error && (
              <Text color="red.500">{error}</Text>
            )}
          </VStack>
        </Box>
      </VStack>
    </Container>
  );
}

export default Home;