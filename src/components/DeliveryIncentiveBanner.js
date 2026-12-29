import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const DeliveryIncentiveBanner = ({ incentive }) => {
  if (!incentive) return null;

  if (incentive.isUnlocked) {
    return (
      <View style={[styles.container, styles.unlockedContainer]}>
        <View style={styles.textRow}>
          <Icon name="checkmark-circle" size={18} color="#0CA201" />
          <Text style={styles.unlockedText}>
            {incentive.specialFee === 0
              ? "Congratulations! You've unlocked FREE Delivery."
              : `Unlocked ${incentive.targetLabel} (saved ₹${(incentive.standardFee - incentive.specialFee).toFixed(0)})!`}
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.textRow}>
        <Icon name="gift-outline" size={16} color="#0CA201" />
        <Text style={styles.text}>
          Add <Text style={styles.bold}>{incentive.bvNeeded.toFixed(2)} BV</Text> more for{' '}
          <Text style={styles.bold}>{incentive.targetLabel}</Text>
        </Text>
      </View>
      <View style={styles.progressBarBg}>
        <View style={[styles.progressBarFill, { width: `${incentive.progress}%` }]} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F0FDF4',
    borderWidth: 1,
    borderColor: '#BBF7D0',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
  },
  unlockedContainer: {
    borderColor: '#0CA201',
  },
  textRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  text: {
    fontSize: 13,
    color: '#166534',
    marginLeft: 8,
    flex: 1,
  },
  unlockedText: {
    fontSize: 13,
    color: '#0CA201',
    fontWeight: 'bold',
    marginLeft: 8,
    flex: 1,
  },
  bold: {
    fontWeight: 'bold',
  },
  progressBarBg: {
    height: 6,
    backgroundColor: '#DCFCE7',
    borderRadius: 3,
    marginTop: 8,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#0CA201',
    borderRadius: 3,
  },
});

export default DeliveryIncentiveBanner;
