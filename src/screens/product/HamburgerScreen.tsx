import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colors from '../../utils/colors';
import strings from '../../utils/strings';

const HamburgerScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{strings.hamburgerScreenText}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.white,
  },
  text: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.black,
  },
});

export default HamburgerScreen;
