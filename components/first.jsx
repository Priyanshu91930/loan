import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Image, Alert } from 'react-native';

const LoginPage = (props) => {
  const { navigation } = props;

  const navigateToSignIn = () => {
    try {
      if (navigation && navigation.navigate) {
        navigation.navigate('SignIn');
      } else {
        Alert.alert('Navigation Error', 'Unable to navigate to Sign In');
      }
    } catch (error) {
      console.error('Navigation error:', error);
      Alert.alert('Navigation Error', 'An error occurred while navigating');
    }
  };

  const navigateToSignUp = () => {
    try {
      if (navigation && navigation.navigate) {
        navigation.navigate('SignUp');
      } else {
        Alert.alert('Navigation Error', 'Unable to navigate to Sign Up');
      }
    } catch (error) {
      console.error('Navigation error:', error);
      Alert.alert('Navigation Error', 'An error occurred while navigating');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.imageContainer}>
        <Image 
          source={require('./images/Top.png')} 
          style={styles.topImage}
          resizeMode="contain"
        />
      </View>
      
      <Text style={styles.tagline}>More Flexible & Innovative</Text>
      <Text style={styles.taglineSubtext}>than a Bank</Text>
      
      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={styles.signInButton}
          onPress={navigateToSignIn}
        >
          <Text style={styles.signInButtonText}>Sign In</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.signUpButton}
          onPress={navigateToSignUp}
        >
          <Text style={styles.signUpButtonText}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageContainer: {
    width: '100%',
    position: 'absolute',
    top: 0,
  },
  topImage: {
    width: '100%',
    height: 200,
  },
  tagline: {
    fontSize: 30,
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 5,
  },
  taglineSubtext: {
    fontSize: 20,
    color: 'gray',
    marginBottom: 50,
  },
  buttonContainer: {
    width: '80%',
  },
  signInButton: {
    backgroundColor: '#5D6AFF',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15,
  },
  signInButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  signUpButton: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#5D6AFF',
  },
  signUpButtonText: {
    color: '#5D6AFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default LoginPage;
