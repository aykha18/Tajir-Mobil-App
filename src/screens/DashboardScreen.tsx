import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { lightTheme, gradients, shadows } from '../constants/theme';
import { DashboardStats } from '../types';

const { width } = Dimensions.get('window');

const DashboardScreen: React.FC = () => {
  const [refreshing, setRefreshing] = useState(false);
  const [stats, setStats] = useState<DashboardStats>({
    today_sales: 0,
    today_transactions: 0,
    total_products: 0,
    low_stock_products: 0,
    total_customers: 0,
    monthly_revenue: 0,
    top_products: [],
    recent_transactions: [],
  });

  const dispatch = useDispatch();
  const { user } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    // TODO: Replace with actual API call
    // For now, using mock data
    setStats({
      today_sales: 1250.50,
      today_transactions: 15,
      total_products: 245,
      low_stock_products: 8,
      total_customers: 89,
      monthly_revenue: 18500.75,
      top_products: [],
      recent_transactions: [],
    });
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadDashboardData();
    setRefreshing(false);
  };

  const StatCard = ({ title, value, subtitle, color, icon }: {
    title: string;
    value: string | number;
    subtitle?: string;
    color: string;
    icon: string;
  }) => (
    <View style={[styles.statCard, { borderLeftColor: color }]}>
      <View style={styles.statHeader}>
        <Text style={styles.statIcon}>{icon}</Text>
        <Text style={styles.statTitle}>{title}</Text>
      </View>
      <Text style={styles.statValue}>{value}</Text>
      {subtitle && <Text style={styles.statSubtitle}>{subtitle}</Text>}
    </View>
  );

  const QuickAction = ({ title, icon, onPress, color }: {
    title: string;
    icon: string;
    onPress: () => void;
    color: string;
  }) => (
    <TouchableOpacity style={styles.quickAction} onPress={onPress}>
      <LinearGradient
        colors={[color, color + '80']}
        style={styles.quickActionGradient}
      >
        <Text style={styles.quickActionIcon}>{icon}</Text>
        <Text style={styles.quickActionTitle}>{title}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {/* Header */}
      <LinearGradient colors={gradients.primary} style={styles.header}>
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.greeting}>Good morning,</Text>
            <Text style={styles.userName}>{user?.full_name || 'User'}</Text>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.notificationButton}>
              <Text style={styles.notificationIcon}>🔔</Text>
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>

      {/* Stats Grid */}
      <View style={styles.statsContainer}>
        <View style={styles.statsRow}>
          <StatCard
            title="Today's Sales"
            value={`$${stats.today_sales.toFixed(2)}`}
            subtitle={`${stats.today_transactions} transactions`}
            color={lightTheme.colors.success}
            icon="💰"
          />
          <StatCard
            title="Products"
            value={stats.total_products}
            subtitle={`${stats.low_stock_products} low stock`}
            color={lightTheme.colors.warning}
            icon="📦"
          />
        </View>
        <View style={styles.statsRow}>
          <StatCard
            title="Customers"
            value={stats.total_customers}
            subtitle="Total registered"
            color={lightTheme.colors.info}
            icon="👥"
          />
          <StatCard
            title="Monthly Revenue"
            value={`$${stats.monthly_revenue.toFixed(2)}`}
            subtitle="This month"
            color={lightTheme.colors.primary}
            icon="📈"
          />
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActionsGrid}>
          <QuickAction
            title="New Sale"
            icon="🛒"
            onPress={() => {/* TODO: Navigate to sales */}}
            color={lightTheme.colors.primary}
          />
          <QuickAction
            title="Add Product"
            icon="➕"
            onPress={() => {/* TODO: Navigate to add product */}}
            color={lightTheme.colors.success}
          />
          <QuickAction
            title="Scan Barcode"
            icon="📱"
            onPress={() => {/* TODO: Open barcode scanner */}}
            color={lightTheme.colors.secondary}
          />
          <QuickAction
            title="View Reports"
            icon="📊"
            onPress={() => {/* TODO: Navigate to reports */}}
            color={lightTheme.colors.info}
          />
        </View>
      </View>

      {/* Recent Activity */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Activity</Text>
        <View style={styles.activityCard}>
          <View style={styles.activityItem}>
            <Text style={styles.activityIcon}>🛒</Text>
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>New sale completed</Text>
              <Text style={styles.activitySubtitle}>$45.50 • 2 minutes ago</Text>
            </View>
          </View>
          <View style={styles.activityItem}>
            <Text style={styles.activityIcon}>📦</Text>
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>Low stock alert</Text>
              <Text style={styles.activitySubtitle}>Product "Coffee Beans" • 5 minutes ago</Text>
            </View>
          </View>
          <View style={styles.activityItem}>
            <Text style={styles.activityIcon}>👤</Text>
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>New customer registered</Text>
              <Text style={styles.activitySubtitle}>John Doe • 10 minutes ago</Text>
            </View>
          </View>
        </View>
      </View>

      {/* System Status */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>System Status</Text>
        <View style={styles.statusCard}>
          <View style={styles.statusItem}>
            <View style={[styles.statusIndicator, { backgroundColor: lightTheme.colors.success }]} />
            <Text style={styles.statusText}>Online</Text>
          </View>
          <View style={styles.statusItem}>
            <View style={[styles.statusIndicator, { backgroundColor: lightTheme.colors.success }]} />
            <Text style={styles.statusText}>Sync Active</Text>
          </View>
          <View style={styles.statusItem}>
            <View style={[styles.statusIndicator, { backgroundColor: lightTheme.colors.warning }]} />
            <Text style={styles.statusText}>8 Low Stock Items</Text>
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
    paddingTop: 60,
    paddingBottom: 24,
    paddingHorizontal: 20,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: {
    fontSize: 16,
    color: lightTheme.colors.background,
    opacity: 0.9,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: lightTheme.colors.background,
  },
  headerActions: {
    flexDirection: 'row',
  },
  notificationButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationIcon: {
    fontSize: 20,
  },
  statsContainer: {
    padding: 20,
  },
  statsRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: lightTheme.colors.surface,
    borderRadius: lightTheme.borderRadius.md,
    padding: 16,
    marginHorizontal: 4,
    borderLeftWidth: 4,
    ...shadows.sm,
  },
  statHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  statIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  statTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: lightTheme.colors.textSecondary,
    flex: 1,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: lightTheme.colors.text,
    marginBottom: 4,
  },
  statSubtitle: {
    fontSize: 11,
    color: lightTheme.colors.textSecondary,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: lightTheme.colors.text,
    marginBottom: 16,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickAction: {
    width: (width - 48) / 2,
    marginBottom: 12,
  },
  quickActionGradient: {
    borderRadius: lightTheme.borderRadius.md,
    padding: 20,
    alignItems: 'center',
    ...shadows.md,
  },
  quickActionIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  quickActionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: lightTheme.colors.background,
  },
  activityCard: {
    backgroundColor: lightTheme.colors.surface,
    borderRadius: lightTheme.borderRadius.md,
    padding: 16,
    ...shadows.sm,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  activityIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: lightTheme.colors.text,
    marginBottom: 2,
  },
  activitySubtitle: {
    fontSize: 12,
    color: lightTheme.colors.textSecondary,
  },
  statusCard: {
    backgroundColor: lightTheme.colors.surface,
    borderRadius: lightTheme.borderRadius.md,
    padding: 16,
    ...shadows.sm,
  },
  statusItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  statusIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 12,
  },
  statusText: {
    fontSize: 14,
    color: lightTheme.colors.text,
  },
});

export default DashboardScreen;
