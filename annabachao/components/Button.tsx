import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

const Button = ({ title, onPress, type = 'primary', style, textStyle, disabled = false }) => {
        const backgroundColor = disabled ? '#D1D5DB' : type === 'primary' ? '#4CAF50' : '#FF9800';
        const color = disabled ? '#9CA3AF' : '#FFFFFF';
        return (
                <TouchableOpacity
                    onPress={onPress}
                    style={[styles.button, { backgroundColor }, style]}
                    disabled={disabled}
                    activeOpacity={0.8}
                >
                    <Text style={[styles.text, { color }, textStyle]}>{title}</Text>
                </TouchableOpacity>
                );
};

const styles = StyleSheet.create({
    button: {
        paddingVertical: 14,
        paddingHorizontal: 20,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 6,
    },
    text: {
        fontSize: 16,
        fontWeight: '600',
    },
});

export default Button;
