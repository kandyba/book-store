import { useState } from 'react';
import { StyleSheet, View, TextInput } from 'react-native';

const FormControl = ({ value, onChangeText, placeholder, keyboardType, ...props }) => {
  return (
    <View>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        keyboardType={keyboardType}
        style={styles.inputControl}
        {...props}
      />
    </View>
  );
};

export default FormControl;

const styles = StyleSheet.create({
  inputControl: {
    height: 50,
    paddingHorizontal: 16,
    width: '100%',

    backgroundColor: '#F2F4F7',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D0D5DD',

    fontSize: 16,
    color: '#101828',

    marginVertical: 8,

    // iOS shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,

    // Android shadow
    elevation: 2,
  },
});

