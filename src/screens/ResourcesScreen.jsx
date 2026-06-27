import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { Card, Title, Paragraph } from 'react-native-paper';

const ResourcesScreen = () => {
  const resources = [
    {
      title: 'Emergency Numbers',
      content: 'Police: 100\nWomen Helpline: 1091\nAmbulance: 102',
    },
    {
      title: 'Nearby Hospitals',
      content: 'This section will show nearby hospitals based on your location',
    },
    {
      title: 'Safety Tips',
      content: '• Share your location with trusted contacts\n• Stay aware of your surroundings\n• Keep emergency numbers handy',
    },
  ];

  return (
    <ScrollView style={styles.container}>
      {resources.map((resource, index) => (
        <Card key={index} style={styles.card}>
          <Card.Content>
            <Title>{resource.title}</Title>
            <Paragraph>{resource.content}</Paragraph>
          </Card.Content>
        </Card>
      ))}
    </ScrollView>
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
});

export default ResourcesScreen;