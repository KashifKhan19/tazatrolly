import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import axios from 'axios';
import { useNavigation } from '@react-navigation/native';

import API_URL from '../components/api';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [verificationCode, setVerificationCode] = useState('');
    const [isVerificationStep, setIsVerificationStep] = useState(false);
    const [userId, setUserId] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const navigation = useNavigation();


    const handleRegister = async () => {
        setIsLoading(true);
        if (password !== confirmPassword) {
            setError('Passwords do not match');
            setIsLoading(false);
            return;
        }
        try {
            const response = await axios.post(API_URL + '/users/register', { name, email, phone, password, });
            if (response.data.success) {
                setUserId(response.data.userId);
                setIsVerificationStep(true);
                setError('');
            } else {
                setError(response.data.message);
            }
        } catch (error) {
            setError('Registration failed. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleVerify = async () => {
        setIsLoading(true);
        try {
            const response = await axios.post(API_URL + '/users/verify', { userId, verificationCode });
        console.log(response)
           
            if (response.data.success) {
                AsyncStorage.setItem('token', response.data.token);
                navigation.navigate('HomeScreen');
            } else {
                setError(response.data.message);
            }
        } catch (error) {
            setError('Verification failed. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.form}>
                <Text style={styles.title}>Register</Text>
                <Text style={styles.subtitle}>Please enter details to register</Text>
                {error && <Text style={styles.error}>{error}</Text>}
                {isLoading && <ActivityIndicator size="large" color="#0000ff" />}
                {!isVerificationStep ? (
                    <>
                        <TextInput
                            style={styles.input}
                            placeholder="Name"
                            value={name}
                            onChangeText={setName}
                        />
                        <TextInput
                            style={styles.input}
                            placeholder="Email"
                            value={email}
                            onChangeText={setEmail}
                        />
                        <TextInput
                            style={styles.input}
                            placeholder="Mobile Number"
                            value={phone}
                            onChangeText={setPhone}
                        />
                        <TextInput
                            style={styles.input}
                            placeholder="Password"
                            secureTextEntry
                            value={password}
                            onChangeText={setPassword}
                        />
                        <TextInput
                            style={styles.input}
                            placeholder="Confirm Password"
                            secureTextEntry
                            value={confirmPassword}
                            onChangeText={setConfirmPassword}
                        />
                        <TouchableOpacity style={styles.button} onPress={handleRegister}>
                            <Text style={styles.buttonText}>Register</Text>
                        </TouchableOpacity>
                    </>
                ) : (
                    <>
                        <TextInput
                            style={styles.input}
                            placeholder="Verification Code"
                            value={verificationCode}
                            onChangeText={setVerificationCode}
                        />
                        <TouchableOpacity style={styles.button} onPress={handleVerify}>
                            <Text style={styles.buttonText}>Verify</Text>
                        </TouchableOpacity>
                    </>
                )}
                <Text style={styles.redirect}>
                    Already have an account?{' '}
                    <Text style={styles.link} onPress={() => navigation.navigate('LoginScreen')}>
                        Sign in here
                    </Text>
                </Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
    },
    form: {
        width: '90%',
        padding: 20,
        backgroundColor: '#fff',
        borderRadius: 10,
        elevation: 5,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
        marginBottom: 20,
    },
    input: {
        height: 40,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 5,
        marginBottom: 15,
        paddingHorizontal: 10,
    },
    button: {
        backgroundColor: '#007bff',
        padding: 10,
        borderRadius: 5,
        alignItems: 'center',
        marginTop: 10,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
    },
    error: {
        color: 'red',
        marginBottom: 15,
    },
    redirect: {
        marginTop: 15,
        textAlign: 'center',
    },
    link: {
        color: '#007bff',
    },
});

export default Register;
