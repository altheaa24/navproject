// screens/HomeScreen.js
import React from 'react';
import { View, Text, Button, StyleSheet, Image, ScrollView } from 'react-native';

const HomeScreen = ({ navigation, route }) => {
  // Get the username from the navigation parameters
  const { username } = route.params;

  return (
    <View style={styles.fullScreenContainer}>
      <ScrollView contentContainerStyle={styles.scrollViewContainer}>
        <Image
          source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }} // Use a public image URL or a local image
          style={styles.logo}
        />
        <Text style={styles.welcomeText}>Welcome, {username}!</Text>
        <Text style={styles.descriptionText}>
          This is the Home screen. You can add more content here that requires scrolling.
        </Text>
        {/* Adding some dummy content to make the ScrollView effective */}
        <Text style={styles.dummyText}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
        </Text>
        <Text style={styles.dummyText}>
          Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
        </Text>
        <Button
          title="Go Back to Login"
          onPress={() => navigation.goBack()}
        />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  fullScreenContainer: {
    flex: 1,
  },
  scrollViewContainer: {
    flexGrow: 1,
    alignItems: 'center',
    padding: 20,
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 20,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  descriptionText: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
  },
  dummyText: {
    fontSize: 14,
    marginBottom: 15,
    textAlign: 'justify',
  },
});

export default HomeScreen;