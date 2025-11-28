import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, PermissionsAndroid, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Geolocation from 'react-native-geolocation-service';
import API_URL from '../config';

const requestLocationPermission = async () => {
  if (Platform.OS === 'ios') {
    const authStatus = await Geolocation.requestAuthorization('whenInUse');
    if (authStatus === 'granted') {
      return true;
    }
    return false;
  }

  return PermissionsAndroid.request(
    PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
  );
};

const PickupRequestScreen = ({ navigation }) => {
  const [wasteType, setWasteType] = useState('');
  const [location, setLocation] = useState(null);

  const getLocation = () => {
    const result = requestLocationPermission();
    result.then(res => {
      if (res) {
        Geolocation.getCurrentPosition(
          position => {
            setLocation(position.coords);
          },
          error => {
            setLocation(false);
          },
          { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 },
        );
      }
    });
  };

  const handleSubmit = async () => {
    if (!location) {
      Alert.alert('Error', 'Please get your location first.');
      return;
    }

    try {
      const token = await AsyncStorage.getItem('token');
      const res = await fetch(`${API_URL}/api/pickup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': token,
        },
        body: JSON.stringify({
          wasteType,
          location: {
            type: 'Point',
            coordinates: [location.longitude, location.latitude],
          },
        }),
      });

      if (res.ok) {
        Alert.alert('Success', 'Pickup request submitted successfully.');
        navigation.navigate('PickupHistory');
      } else {
        const data = await res.json();
        const errorMessage = data.errors && data.errors[0] ? data.errors[0].msg : 'An error occurred.';
        Alert.alert('Error', errorMessage);
      }
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'An error occurred.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Request a Pickup</Text>
      <TextInput
        style={styles.input}
        placeholder="Waste Type"
        value={wasteType}
        onChangeText={setWasteType}
      />
      <Button title="Get Location" onPress={getLocation} />
      <Text>
        {location ? `Lat: ${location.latitude}, Lon: ${location.longitude}` : 'Location not set'}
      </Text>
      <Button title="Submit Request" onPress={handleSubmit} />
      <Button
        title="View Pickup History"
        onPress={() => navigation.navigate('PickupHistory')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
  input: {
    width: '80%',
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 20,
    paddingHorizontal: 10,
  },
});

export default PickupRequestScreen;
