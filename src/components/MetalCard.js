import { StyleSheet, Text, TouchableOpacity } from 'react-native';

const getMetalColor = (metal) => {
  switch (metal) {
    case 'gold':
      return '#facc15';
    case 'silver':
      return '#e5e7eb';
    case 'platinum':
      return '#60a5fa';
    case 'palladium':
      return '#c084fc';
    default:
      return '#fff';
  }
};

export default function MetalCard({ metal, data, loading, error, onPress }) {
  const color = getMetalColor(metal);

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={styles.card}>
      <Text style={[styles.title, { color }]}>{metal.toUpperCase()}</Text>

      {loading ? (
        <Text style={styles.loading}>Loading...</Text>
      ) : error ? (
        <Text style={styles.error}>Failed to load</Text>
      ) : (
        <>
          <Text style={styles.price}>Rs {data?.price ?? '-'}</Text>
          <Text style={styles.time}>{data?.timestamp ?? '--:--:--'}</Text>
        </>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1e293b',
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#334155',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 4,
  },
  time: {
    color: '#94a3b8',
    fontSize: 12,
    marginTop: 4,
  },
  title: {
    fontSize: 18,
  },
  price: {
    color: '#22c55e',
    fontSize: 16,
    marginTop: 8,
  },
  loading: {
    color: '#94a3b8',
    fontSize: 14,
    marginTop: 8,
  },
  error: {
    color: '#ef4444',
    fontSize: 14,
    marginTop: 8,
  },
});
