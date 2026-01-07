import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StyleSheet, View } from 'react-native';

import HomeScreen from '../screens/home/HomeScreen';
import HamburgerScreen from '../screens/product/HamburgerScreen';
import CartScreen from '../screens/product/CartScreen';
import FavoritesScreen from '../screens/product/FavoritesScreen';
import ProfileScreen from '../screens/product/ProfileScreen';

import HomeIcon from '../assets/svg/Home.svg';
import HumBurgerIcon from '../assets/svg/humburger.svg';
import CartIcon from '../assets/svg/cart.svg';
import FavIcon from '../assets/svg/fav.svg';
import ProfileIcon from '../assets/svg/profile.svg';
import colors from '../utils/colors';

const Tab = createBottomTabNavigator();


const TAB_ROUTES = [
  {
    name: 'Home',
    component: HomeScreen,
    Icon: HomeIcon,
  },
  {
    name: 'Hamburger',
    component: HamburgerScreen,
    Icon: HumBurgerIcon,
  },
  {
    name: 'Cart',
    component: CartScreen,
    Icon: CartIcon,
  },
  {
    name: 'Favorites',
    component: FavoritesScreen,
    Icon: FavIcon,
  },
  {
    name: 'Profile',
    component: ProfileScreen,
    Icon: ProfileIcon,
  },
];


const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: styles.tabBar,
      }}
    >
      {TAB_ROUTES.map(({ name, component, Icon }) => (
        <Tab.Screen
          key={name}
          name={name}
          component={component}
          options={{
            tabBarIcon: ({ focused }) => (
              <View style={styles.iconWrapper}>
                <Icon
                  width={24}
                  height={24}
                  opacity={focused ? 1 : 0.6}
                />
              </View>
            ),
          }}
        />
      ))}
    </Tab.Navigator>
  );
};

export default TabNavigator;


const styles = StyleSheet.create({
  tabBar: {
    height: 65,
    backgroundColor: colors.tabBarBackground,
    paddingBottom: 10,
  },
  iconWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
