import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { RootState } from '../store';
import { checkAuthStatus } from '../store/slices/authSlice';
import LoadingScreen from './LoadingScreen';

interface AuthGuardProps {
  children: React.ReactNode;
}

const AuthGuard: React.FC<AuthGuardProps> = ({ children }) => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const { isAuthenticated, isLoading, user } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    // Check authentication status on component mount
    dispatch(checkAuthStatus());
  }, [dispatch]);

  useEffect(() => {
    // Navigate based on authentication status
    if (!isLoading) {
      if (isAuthenticated && user) {
        // User is authenticated, stay on current screen
        return;
      } else {
        // User is not authenticated, navigate to login
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' as never }],
        });
      }
    }
  }, [isAuthenticated, isLoading, user, navigation]);

  // Show loading screen while checking authentication
  if (isLoading) {
    return <LoadingScreen message="Checking authentication..." />;
  }

  // If not authenticated, don't render children
  if (!isAuthenticated) {
    return null;
  }

  // User is authenticated, render the protected component
  return <>{children}</>;
};

export default AuthGuard;
