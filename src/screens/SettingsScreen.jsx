import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { List, Switch, Divider } from 'react-native-paper';

const SettingsScreen = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [locationTracking, setLocationTracking] = useState(true);
  const [powerButtonSOS, setPowerButtonSOS] = useState(true);

  return (
    <View style={styles.container}>
      <List.Section>
        <List.Item
          title="Dark Mode"
          right={() => (
            <Switch
              value={darkMode}
              onValueChange={() => setDarkMode(!darkMode)}
            />
          )}
        />
        <Divider />
        <List.Item
          title="Location Tracking"
          description="Allow app to track location in background"
          right={() => (
            <Switch
              value={locationTracking}
              onValueChange={() => setLocationTracking(!locationTracking)}
            />
          )}
        />
        <Divider />
        <List.Item
          title="Power Button SOS"
          description="Double press power button for SOS"
          right={() => (
            <Switch
              value={powerButtonSOS}
              onValueChange={() => setPowerButtonSOS(!powerButtonSOS)}
            />
          )}
        />
      </List.Section>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
});

export default SettingsScreen;