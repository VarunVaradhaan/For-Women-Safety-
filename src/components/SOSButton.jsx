import React from 'react';
import { Button, useToast } from '@chakra-ui/react';

function SOSButton() {
  const toast = useToast();

  const handleSOS = () => {
    // In a real app, this would trigger emergency contacts notification
    toast({
      title: "SOS Activated",
      description: "Emergency contacts would be notified with your location",
      status: "error",
      duration: 5000,
      isClosable: true,
    });
  };

  return (
    <Button
      size="lg"
      colorScheme="red"
      w="full"
      h="100px"
      fontSize="2xl"
      onClick={handleSOS}
      _hover={{
        transform: 'scale(1.02)',
      }}
      transition="all 0.2s"
    >
      SOS EMERGENCY
    </Button>
  );
}

export default SOSButton;