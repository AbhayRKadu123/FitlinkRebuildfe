
import { NativeModules, NativeEventEmitter, PermissionsAndroid, Platform } from 'react-native';

const { StepCounter } = NativeModules;

const stepCounterEmitter = StepCounter
    ? new NativeEventEmitter(StepCounter)
    : null;

export const requestStepPermission = async () => {
    if (Platform.OS !== 'android') {
        return false;
    }

    if (Platform.Version >= 29) {
        const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.ACTIVITY_RECOGNITION
        );

        return granted === PermissionsAndroid.RESULTS.GRANTED;
    }

    return true;
};

export const checkSensorAvailability = async () => {
    if (!StepCounter) {
        throw new Error('Step Counter native module not found');
    }

    return await StepCounter.isSensorAvailable();
};

export const startStepTracking = async (onStepUpdate) => {
    if (!StepCounter || !stepCounterEmitter) {
        throw new Error('Step Counter module not found');
    }

    const hasPermission = await requestStepPermission();

    if (!hasPermission) {
        throw new Error('Activity recognition permission denied');
    }

    const subscription = stepCounterEmitter.addListener(
        'stepCount',
        onStepUpdate
    );

    try {
        await StepCounter.startTracking();

        return subscription;
    } catch (error) {
        subscription.remove();
        throw error;
    }
};

export const stopStepTracking = async (subscription) => {
    if (subscription) {
        subscription.remove();
    }

    if (StepCounter) {
        await StepCounter.stopTracking();
    }
};
