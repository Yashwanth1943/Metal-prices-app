import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';

import { fetchMetalPrice } from '../services/api';

const VALID_METALS = ['gold', 'silver', 'platinum', 'palladium'];

export default function DetailsScreen() {
  const { metal } = useLocalSearchParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!metal || !VALID_METALS.includes(metal)) {
      setError(true);
      return;
    }

    fetchMetalPrice(metal)
      .then((res) => {
        setData(res);
        setError(false);
      })
      .catch(() => {
        setError(true);
      });
  }, [metal]);

  if (error) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0f172a' }}>
        <Text style={{ color: '#ef4444', fontSize: 16 }}>Failed to load details.</Text>
      </View>
    );
  }

  if (!data) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0f172a' }}>
        <ActivityIndicator color="#22c55e" size="large" />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 20, backgroundColor: '#0f172a' }}>
      <Text style={{ fontSize: 24, color: '#facc15', marginBottom: 10 }}>{data.name} Details</Text>
      <Text style={{ color: '#22c55e', fontSize: 20 }}>Rs {data.price}</Text>
      <Text style={{ color: '#fff', marginTop: 10 }}>Previous Open: Rs {data.open}</Text>
      <Text style={{ color: '#fff' }}>Previous Close: Rs {data.close}</Text>
      <Text style={{ color: '#94a3b8', marginTop: 12 }}>Updated: {data.timestamp}</Text>
    </View>
  );
}
