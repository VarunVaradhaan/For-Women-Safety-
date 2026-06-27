import { useState } from 'react';

const useLocation = (toast) => {
  const [location, setLocation] = useState(null);
  const [error, setError] = useState(null);

  const getLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        });
        toast({
          title: 'Location updated',
          status: 'success',
          duration: 3000,
          isClosable: true,
        });
      },
      (error) => {
        setError('Unable to retrieve your location');
        toast({
          title: 'Error',
          description: error.message,
          status: 'error',
          duration: 3000,
          isClosable: true,
        });
      }
    );
  };

  return { location, error, getLocation };
};

export default useLocation;