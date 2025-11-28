import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import API_URL from '../config';

const PickupHistoryScreen = () => {
  const [pickupRequests, setPickupRequests] = useState([]);

  useEffect(() => {
    const fetchPickupRequests = async () => {
      try {
        const token = await AsyncStorage.getItem('token');
        const res = await fetch(`${API_URL}/api/pickup`, {
          headers: {
            'x-auth-token': token,
          },
        });

        if (res.ok) {
          const data = await res.json();
          setPickupRequests(data);
        } else {
          Alert.alert('Error', 'Could not fetch pickup history.');
        }
      } catch (err) {
        console.error(err);
        Alert.alert('Error', 'An error occurred.');
      }
    };

    fetchPickupRequests();
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Text>{item.wasteType}</Text>
      <Text>{item.status}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pickup History</Text>
      <FlatList
        data={pickupRequests}
        renderItem={renderItem}
        keyExtractor={(item) => item._id}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 22,
  },
  title: {
    fontSize: 24,
    textAlign: 'center',
    marginBottom: 20,
  },
  item: {
    padding: 10,
    fontSize: 18,
    height: 44,
  },
});

export default PickupHistoryScreen;
