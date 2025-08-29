import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl, TouchableOpacity, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { lightTheme, darkTheme } from '../constants/theme';
import { apiService } from '../services/api';

const DashboardScreen: React.FC = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state: RootState) => state.auth);
  const [refreshing, setRefreshing] = useState(false);
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [recentBills, setRecentBills] = useState<any[]>([]);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [statsResponse, billsResponse] = await Promise.all([
        apiService.getDashboardStats(),
        apiService.getRecentTransactions(),
      ]);

      if (statsResponse.success) {
        setDashboardData(statsResponse.data);
      }

      if (billsResponse.success) {
        const billsData = billsResponse.data as any;
        setRecentBills(billsData.data || billsData || []);
      }
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadDashboardData();
    setRefreshing(false);
  };

  // Fallback data if API fails
  const fallbackStats = {
    total_sales: 15420.50,
    total_orders: 89,
    average_order_value: 173.26,
    total_customers: 156,
    today_sales: 1250.75,
    today_orders: 8,
    low_stock_products: 12,
    pending_payments: 3,
  };

  const stats = dashboardData || fallbackStats;

  const quickActions = [
    { id: 1, title: 'New Sale', icon: '🛒', action: 'sales' },
    { id: 2, title: 'Add Product', icon: '📦', action: 'products' },
    { id: 3, title: 'Add Customer', icon: '👤', action: 'customers' },
    { id: 4, title: 'View Reports', icon: '📊', action: 'reports' },
  ];

  const handleQuickAction = (action: string) => {
    // TODO: Navigate to respective screens
    Alert.alert('Quick Action', `Navigate to ${action}`);
  };

  return (
    <ScrollView style={styles.container} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>
      {/* Header */}
      <LinearGradient
        colors={[lightTheme.colors.primary, lightTheme.colors.primary]}
        style={styles.header}
      >
        <Text style={styles.welcomeText}>Welcome back, {user?.full_name || 'User'}!</Text>
        <Text style={styles.dateText}>{new Date().toLocaleDateString()}</Text>
      </LinearGradient>

      {/* Stats Cards */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>${stats.total_sales?.toLocaleString() || '0'}</Text>
          <Text style={styles.statLabel}>Total Sales</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{stats.total_orders || '0'}</Text>
          <Text style={styles.statLabel}>Total Orders</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>${stats.average_order_value || '0'}</Text>
          <Text style={styles.statLabel}>Avg Order</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{stats.total_customers || '0'}</Text>
          <Text style={styles.statLabel}>Customers</Text>
        </View>
      </View>

      {/* Today's Stats */}
      <View style={styles.todayStatsContainer}>
        <Text style={styles.sectionTitle}>Today's Performance</Text>
        <View style={styles.todayStats}>
          <View style={styles.todayStat}>
            <Text style={styles.todayStatValue}>${stats.today_sales || '0'}</Text>
            <Text style={styles.todayStatLabel}>Today's Sales</Text>
          </View>
          <View style={styles.todayStat}>
            <Text style={styles.todayStatValue}>{stats.today_orders || '0'}</Text>
            <Text style={styles.todayStatLabel}>Today's Orders</Text>
          </View>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.quickActionsContainer}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActionsGrid}>
          {quickActions.map(action => (
            <TouchableOpacity 
              key={action.id} 
              style={styles.quickActionCard}
              onPress={() => handleQuickAction(action.action)}
            >
              <Text style={styles.quickActionIcon}>{action.icon}</Text>
              <Text style={styles.quickActionTitle}>{action.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Recent Activity */}
      <View style={styles.recentActivityContainer}>
        <Text style={styles.sectionTitle}>Recent Transactions</Text>
        {recentBills.length === 0 ? (
          <Text style={styles.emptyText}>No recent transactions</Text>
        ) : (
          recentBills.slice(0, 5).map(bill => (
            <View key={bill.bill_id} style={styles.activityItem}>
              <View style={styles.activityIcon}>
                <Text style={styles.activityIconText}>🛒</Text>
              </View>
              <View style={styles.activityContent}>
                <Text style={styles.activityTitle}>Bill #{bill.bill_id}</Text>
                <Text style={styles.activitySubtitle}>
                  {bill.customer_name || 'Walk-in Customer'}
                </Text>
                <Text style={styles.activityTime}>
                  {new Date(bill.created_at).toLocaleDateString()}
                </Text>
              </View>
              <Text style={styles.activityAmount}>${bill.total_amount}</Text>
            </View>
          ))
        )}
      </View>

      {/* System Status */}
      <View style={styles.systemStatusContainer}>
        <Text style={styles.sectionTitle}>System Status</Text>
        <View style={styles.statusItems}>
          <View style={styles.statusItem}>
            <Text style={styles.statusLabel}>Low Stock Products:</Text>
            <Text style={styles.statusValue}>{stats.low_stock_products || '0'}</Text>
          </View>
          <View style={styles.statusItem}>
            <Text style={styles.statusLabel}>Pending Payments:</Text>
            <Text style={styles.statusValue}>{stats.pending_payments || '0'}</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: lightTheme.colors.background,
  },
  header: {
    padding: 20,
    paddingTop: 40,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: lightTheme.colors.background,
    marginBottom: 4,
  },
  dateText: {
    fontSize: 16,
    color: lightTheme.colors.background,
    opacity: 0.8,
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 16,
    gap: 12,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: lightTheme.colors.surface,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: lightTheme.colors.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: lightTheme.colors.textSecondary,
    textAlign: 'center',
  },
  todayStatsContainer: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: lightTheme.colors.text,
    marginBottom: 12,
  },
  todayStats: {
    flexDirection: 'row',
    gap: 12,
  },
  todayStat: {
    flex: 1,
    backgroundColor: lightTheme.colors.surface,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  todayStatValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: lightTheme.colors.success,
    marginBottom: 4,
  },
  todayStatLabel: {
    fontSize: 12,
    color: lightTheme.colors.textSecondary,
  },
  quickActionsContainer: {
    padding: 16,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  quickActionCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: lightTheme.colors.surface,
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  quickActionIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  quickActionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: lightTheme.colors.text,
    textAlign: 'center',
  },
  recentActivityContainer: {
    padding: 16,
  },
  emptyText: {
    textAlign: 'center',
    color: lightTheme.colors.textSecondary,
    fontStyle: 'italic',
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: lightTheme.colors.surface,
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  activityIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: lightTheme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  activityIconText: {
    fontSize: 16,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: lightTheme.colors.text,
    marginBottom: 2,
  },
  activitySubtitle: {
    fontSize: 12,
    color: lightTheme.colors.textSecondary,
    marginBottom: 2,
  },
  activityTime: {
    fontSize: 10,
    color: lightTheme.colors.textSecondary,
  },
  activityAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: lightTheme.colors.primary,
  },
  systemStatusContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  statusItems: {
    gap: 8,
  },
  statusItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: lightTheme.colors.surface,
    padding: 12,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  statusLabel: {
    fontSize: 14,
    color: lightTheme.colors.text,
  },
  statusValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: lightTheme.colors.primary,
  },
});

export default DashboardScreen;
