import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import SearchIcon from '../../assets/svg/search';
import colors from '../../utils/colors';
import strings from '../../utils/strings';

const SearchBar = ({ value, onChangeText, style }: any) => {
  return (
    <View style={[styles.container, style]}>
      <SearchIcon />

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={strings.searchProduct}
        placeholderTextColor={colors.placeholderGray} 
        style={styles.input}
        selectionColor={colors.black} 
        autoCorrect={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 46,
    borderWidth: 1,
    borderColor: colors.borderGray,
    margin: 16,
  },
  input: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
    color: colors.black, 
    includeFontPadding: false, 
    paddingVertical: 0,
  },
});


export default SearchBar;
