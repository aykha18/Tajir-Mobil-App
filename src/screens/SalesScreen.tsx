import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { addToCart, removeFromCart } from '../store/slices/salesSlice';
import { lightTheme } from '../constants/theme';

const SalesScreen: React.FC = () => {
  const dispatch = useDispatch();
  const { cart } = useSelector((state: RootState) => state.sales);

  const total = cart.reduce((sum, item) => sum + item.total_price, 0);

  return (
    <View style={styles.container}>
      <ScrollView style={styles.productsSection}>
        <Text style={styles.sectionTitle}>Products</Text>
        <Text style={styles.placeholder}>Product catalog will be displayed here</Text>
      </ScrollView>
      
      <View style={styles.cartSection}>
        <Text style={styles.sectionTitle}>Cart ({cart.length} items)</Text>
        <Text style={styles.total}>Total: ${total.toFixed(2)}</Text>
        <TouchableOpacity style={styles.checkoutButton}>
          <Text style={styles.checkoutButtonText}>Checkout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: lightTheme.colors.background,
  },
  productsSection: {
    flex: 1,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: lightTheme.colors.text,
    marginBottom: 16,
  },
  placeholder: {
    textAlign: 'center',
    color: lightTheme.colors.textSecondary,
    marginTop: 50,
  },
  cartSection: {
    padding: 20,
    backgroundColor: lightTheme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: lightTheme.colors.border,
  },
  total: {
    fontSize: 20,
    fontWeight: 'bold',
    color: lightTheme.colors.text,
    marginBottom: 16,
  },
  checkoutButton: {
    backgroundColor: lightTheme.colors.primary,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  checkoutButtonText: {
    color: lightTheme.colors.background,
    fontSize: 16,
    fontWeight: '600',
  },
});

export default SalesScreen;
