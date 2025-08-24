/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  useColorScheme,
  Button,
  View,
  Text,
  ScrollView,
} from 'react-native';

import RNCustomToast from 'react-native-custom-toast';

function App(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';

  const backgroundStyle = {
    backgroundColor: isDarkMode ? '#333' : '#FFF',
    flex: 1,
  };

  const textColor = isDarkMode ? '#FFF' : '#000';

  const showShortToast = () => {
    RNCustomToast.show('Short toast message!', RNCustomToast.SHORT);
  };

  const showLongToast = () => {
    RNCustomToast.show('This is a longer toast message that stays visible longer!', RNCustomToast.LONG);
  };

  const showCustomToast = () => {
    RNCustomToast.show('Custom 5 second toast!', 5.0);
  };

  const testInvalidInputs = () => {
    // Test error handling
    RNCustomToast.show(123 as any); // Should show warning
    RNCustomToast.show('Valid message', 'invalid' as any); // Should show warning
  };

  return (
    <SafeAreaView style={backgroundStyle}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={backgroundStyle.backgroundColor}
      />
      <ScrollView contentInsetAdjustmentBehavior="automatic" style={backgroundStyle}>
        <View style={styles.container}>
          <Text style={[styles.title, {color: textColor}]}>
            React Native Custom Toast Test
          </Text>
          
          <Text style={[styles.subtitle, {color: textColor}]}>
            Constants: SHORT={RNCustomToast.SHORT}, LONG={RNCustomToast.LONG}
          </Text>

          <View style={styles.buttonContainer}>
            <Button title="Show Short Toast" onPress={showShortToast} />
          </View>

          <View style={styles.buttonContainer}>
            <Button title="Show Long Toast" onPress={showLongToast} />
          </View>

          <View style={styles.buttonContainer}>
            <Button title="Show Custom Duration (5s)" onPress={showCustomToast} />
          </View>

          <View style={styles.buttonContainer}>
            <Button 
              title="Test Error Handling" 
              onPress={testInvalidInputs}
              color="#ff6b6b"
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 30,
    textAlign: 'center',
  },
  buttonContainer: {
    marginVertical: 10,
    width: '80%',
  },
});

export default App;
