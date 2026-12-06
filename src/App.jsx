import React, { useEffect } from 'react';
import { NavigationContainer, getStateFromPath } from '@react-navigation/native';
import SplashScreen from 'react-native-splash-screen';
import AppNavigator from './navigation/AppNavigator';
import { Linking, StatusBar } from 'react-native';

import { AuthProvider } from './context/AuthContext';
import { FavoriteProvider } from './context/FavoriteContext';
import { CartProvider } from './context/CartContext';
import { PincodeProvider } from './context/PincodeContext';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  capturePlayInstallReferrer,
  extractReferralCodeFromString,
  savePendingReferralCode,
} from './services/referralService';

const linking = {
  prefixes: ['earn24://', 'https://newapi.earn24.in', 'https://earn24.in'],
  getStateFromPath: (path, options) => {
    const referralCode = extractReferralCodeFromString(path);
    if (referralCode) {
      savePendingReferralCode(referralCode);
      return {
        routes: [
          { name: 'AppTabs' },
          {
            name: 'SignUp',
            params: { referralCode },
          },
        ],
      };
    }

    // Handle both /share/product/:id and /product/:id deep links directly to ProductDetailsScreen
    const match = path.match(/(?:share\/)?product\/([^\/?#]+)/i);
    if (match) {
      return {
        routes: [
          {
            name: 'ProductDetails',
            params: { productId: match[1], id: match[1] },
          },
        ],
      };
    }
    return getStateFromPath(path, options);
  },
};

const App = () => {
  useEffect(() => {
    const timer = setTimeout(() => {
      SplashScreen.hide();
    }, 100);

    capturePlayInstallReferrer();

    const persistReferralFromUrl = (url) => {
      const code = extractReferralCodeFromString(url);
      if (code) {
        savePendingReferralCode(code);
      }
    };

    Linking.getInitialURL().then((url) => {
      if (url) persistReferralFromUrl(url);
    }).catch(() => {});

    const urlSubscription = Linking.addEventListener('url', ({ url }) => {
      if (url) persistReferralFromUrl(url);
    });

    return () => {
      clearTimeout(timer);
      urlSubscription?.remove?.();
    };
  }, []);

  return (
    <SafeAreaProvider>
      <NavigationContainer linking={linking}>
        <AuthProvider>
          <FavoriteProvider>
            <PincodeProvider>
              <CartProvider>
                <StatusBar barStyle="dark-content" />
                <AppNavigator />
              </CartProvider>
            </PincodeProvider>
          </FavoriteProvider>
        </AuthProvider>
      </NavigationContainer>
    </SafeAreaProvider>
  );
};

export default App;
