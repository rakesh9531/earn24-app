import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const StockAdjustmentModal = ({
  visible,
  stockIssues = [],
  isAdjusting = false,
  onCancel,
  onAdjustAndProceed,
}) => {
  const hasAnyInStock = stockIssues.some((issue) => Number(issue.available_stock) > 0);

  return (
    <Modal
      visible={Boolean(visible)}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <View style={styles.overlay}>
        <View style={styles.card}>
          <View style={styles.headerRow}>
            <View style={styles.iconCircle}>
              <Icon name="alert-circle" size={26} color="#EA580C" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>Insufficient Stock</Text>
              <Text style={styles.subtitle}>
                The following items in your basket exceed currently available stock:
              </Text>
            </View>
          </View>

          <ScrollView style={styles.listScroll} showsVerticalScrollIndicator>
            {stockIssues.map((issue, idx) => {
              const isOut = Boolean(issue.out_of_stock) || Number(issue.available_stock) <= 0;
              return (
                <View key={`${issue.cart_item_id || issue.offer_id || idx}`} style={styles.issueRow}>
                  <View style={styles.issueInfo}>
                    <Text style={styles.productName} numberOfLines={2}>
                      {issue.product_name || 'Product'}
                    </Text>
                    <Text style={styles.requestedText}>
                      Requested Qty: {issue.requested_qty}
                    </Text>
                  </View>
                  <View style={[styles.badge, isOut ? styles.badgeOut : styles.badgeLow]}>
                    <Text style={[styles.badgeText, isOut ? styles.badgeTextOut : styles.badgeTextLow]}>
                      {isOut ? 'Out of stock' : `Only ${issue.available_stock} left`}
                    </Text>
                  </View>
                </View>
              );
            })}
          </ScrollView>

          <Text style={styles.helperText}>
            {hasAnyInStock
              ? 'Tap "Adjust & Proceed" to update quantities to available stock and remove out-of-stock items.'
              : 'Tap "Adjust & Proceed" to remove out-of-stock items from your basket.'}
          </Text>

          <View style={styles.actionsRow}>
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={onCancel}
              disabled={isAdjusting}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.proceedButton, isAdjusting && styles.buttonDisabled]}
              onPress={onAdjustAndProceed}
              disabled={isAdjusting}
            >
              {isAdjusting ? (
                <ActivityIndicator size="small" color="#FFFFFF" />
              ) : (
                <Text style={styles.proceedText}>Adjust & Proceed</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 14,
  },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#FFF7ED',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FED7AA',
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0F172A',
  },
  subtitle: {
    fontSize: 12.5,
    color: '#64748B',
    marginTop: 2,
    lineHeight: 18,
  },
  listScroll: {
    maxHeight: 230,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#E2E8F0',
    paddingVertical: 6,
  },
  issueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 9,
    borderBottomWidth: 0.5,
    borderBottomColor: '#F1F5F9',
    gap: 10,
  },
  issueInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#1E293B',
  },
  requestedText: {
    fontSize: 11.5,
    color: '#64748B',
    marginTop: 2,
  },
  badge: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1,
  },
  badgeLow: {
    backgroundColor: '#FFF7ED',
    borderColor: '#FDBA74',
  },
  badgeOut: {
    backgroundColor: '#FEF2F2',
    borderColor: '#FCA5A5',
  },
  badgeText: {
    fontSize: 11.5,
    fontWeight: '700',
  },
  badgeTextLow: {
    color: '#EA580C',
  },
  badgeTextOut: {
    color: '#DC2626',
  },
  helperText: {
    fontSize: 12,
    color: '#475569',
    marginTop: 12,
    lineHeight: 17,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },
  cancelText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
  },
  proceedButton: {
    flex: 1.5,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    backgroundColor: '#0CA201',
  },
  proceedText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  buttonDisabled: {
    opacity: 0.7,
  },
});

export default StockAdjustmentModal;
