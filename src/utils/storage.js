import AsyncStorage from '@react-native-async-storage/async-storage';

const TOKEN_KEY = 'fitlink_auth_token';
const USER_KEY = 'fitlink_user';

// Save token
export const saveToken = async (token) => {
    try {
        await AsyncStorage.setItem(TOKEN_KEY, token);
    } catch (error) {
        console.log('Token save error:', error);
    }
};

// Get token
export const getToken = async () => {
    try {
        return await AsyncStorage.getItem(TOKEN_KEY);
    } catch (error) {
        console.log('Token fetch error:', error);
        return null;
    }
};

// Save user
export const saveUser = async (user) => {
    try {
        await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
    } catch (error) {
        console.log('User save error:', error);
    }
};

// Get user
export const getUser = async () => {
    try {
        const user = await AsyncStorage.getItem(USER_KEY);
        return user ? JSON.parse(user) : null;
    } catch (error) {
        console.log('User fetch error:', error);
        return null;
    }
};

// Clear login data
export const clearStorage = async () => {
    await AsyncStorage.multiRemove([TOKEN_KEY, USER_KEY]);
};