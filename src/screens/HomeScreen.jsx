import React, { useState, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { Button, Card, Title, Paragraph, FAB } from 'react-native-paper';
import Geolocation from 'react-native-geolocation-service';
import AsyncStorage from '@react-native-async-storage/async-storage';

const HomeScreen = ({ navigation }) => {
  const [location, setLocation] = useState(null);
  const [sosActive, setSosActive] = useState(false);

  useEffect(() => {
    requestLocationPermission();
  }, []);

  const requestLocationPermission = async () => {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        getCurrentLocation();
      }
    } catch (err) {
      console.warn(err);
    }
  };

  const getCurrentLocation = () => {
    Geolocation.getCurrentPosition(
      (position) => {
        setLocation(position.coords);
      },
      (error) => console.log(error),
      { enableHighAccuracy: true }
    );
  };

  const activateSOS = async () => {
    setSosActive(true);
    // Get emergency contacts
    const contacts = await AsyncStorage.getItem('emergencyContacts');
    if (contacts && location) {
      // Send SOS messages with location
      // Implementation for sending messages would go here
    }
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Title>Emergency Help</Title>
          <Paragraph>Double press power button or use SOS button for emergency</Paragraph>
        </Card.Content>
        <Card.Actions>
          <Button 
            mode="contained" 
            onPress={activateSOS}
            style={styles.sosButton}
          >
            SOS
          </Button>
        </Card.Actions>
      </Card>

      <FAB
        style={styles.fab}
        icon="plus"
        onPress={() => navigation.navigate('Contacts')}
        label="Add Emergency Contact"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  card: {
    marginBottom: 16,
  },
  sosButton: {
    backgroundColor: '#ff1744',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#FF4081',
  },
});

export default HomeScreen;