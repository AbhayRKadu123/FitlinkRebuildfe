// // import axios from 'axios';

// // const API = axios.create({
// //     baseURL: 'http://10.213.133.96:5000/api',
// //     headers: {
// //         'Content-Type': 'application/json',
// //     },
// // });

// // export default API;

// import axios from 'axios';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// const API = axios.create({
//     baseURL: 'http://10.119.253.96:5000/api',
//     // baseURL:'https://fitlinkrebuildbackend.onrender.com/api',
//     headers: {
//         'Content-Type': 'application/json',
//     },
// });

// // Automatically attach token to every request
// API.interceptors.request.use(
//     async (config) => {
//         try {
//             const token = await AsyncStorage.getItem('token');

//             if (token) {
//                 config.headers.Authorization = `Bearer ${token}`;
//             }

//             return config;
//         } catch (error) {
//             console.log('Token retrieval error:', error);
//             return config;
//         }
//     },
//     (error) => {
//         return Promise.reject(error);
//     }
// );

// export default API;
// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Keychain from 'react-native-keychain';
import { CommonActions } from '@react-navigation/native';
import { navigationRef } from '../navigation/NavigationService';
import { Alert } from 'react-native';

const API = axios.create({
    // baseURL: 'http://10.119.253.96:5000/api',
    baseURL: 'https://fitlinkrebuildbackend.onrender.com/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Automatically attach token to every request
API.interceptors.request.use(
    async (config) => {
        try {
            const token = await AsyncStorage.getItem('token');

            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }

            return config;
        } catch (error) {
            console.log('Token retrieval error:', error);
            return config;
        }
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Handle expired JWT
API.interceptors.response.use(
    response => response,

    async error => {
        const status = error.response?.status;
        const requestUrl = error.config?.url || '';

        const isAuthRequest =
            requestUrl.includes('/auth/login') ||
            requestUrl.includes('/auth/register');

        if (status === 401 && !isAuthRequest) {
            console.log('JWT expired or unauthorized');
            console.log('Navigation ready:', navigationRef.isReady());

            try {
                // Clear stored JWT
                await AsyncStorage.removeItem('token');

                // Clear Keychain token
                await Keychain.resetGenericPassword({
                    service: 'fitlink_auth_token',
                });

                // Reset navigation to Auth
                if (navigationRef.isReady()) {
                    navigationRef.resetRoot({
                        index: 0,
                        routes: [{ name: 'Auth' }],
                    });

                    console.log('Navigated to Auth');
                } else {
                    console.log('Navigation container is not ready');
                }

            } catch (storageError) {
                console.log('Session cleanup error:', storageError);
            }
        }

        return Promise.reject(error);
    }
);

export default API;
