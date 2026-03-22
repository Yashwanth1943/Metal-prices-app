import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';

import MetalCard from '../components/MetalCard';
import { fetchMetalPrice } from '../services/api';

const METALS = ['gold', 'silver', 'platinum', 'palladium'];

export default function HomeScreen() {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState({});
  const [error, setError] = useState({});

  const router = useRouter();

  useEffect(() => {
    METALS.forEach((metal) => {
      setLoading((prev) => ({ ...prev, [metal]: true }));

      fetchMetalPrice(metal)
        .then((res) => {
          setData((prev) => ({ ...prev, [metal]: res }));
          setError((prev) => ({ ...prev, [metal]: false }));
        })
        .catch(() => {
          setError((prev) => ({ ...prev, [metal]: true }));
        })
        .finally(() => {
          setLoading((prev) => ({ ...prev, [metal]: false }));
        });
    });
  }, []);

  return (
    <View style={{ flex: 1, padding: 20, backgroundColor: '#0f172a' }}>
      <Text style={{ fontSize: 24, color: '#fff', marginBottom: 20 }}>Live Metal Prices</Text>
      {METALS.map((metal) => (
        <MetalCard
          key={metal}
          metal={metal}
          data={data[metal]}
          loading={!!loading[metal]}
          error={!!error[metal]}
          onPress={() =>
            router.push({
              pathname: '/details',
              params: { metal },
            })
          }
        />
      ))}
    </View>
  );
}
