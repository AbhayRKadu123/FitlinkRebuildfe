
import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';

import { Ionicons } from '@react-native-vector-icons/ionicons';
import API from "../api/api"


const ChangePasswordModal = ({ visible, onClose }) => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [loading, setLoading] = useState(false);

  const resetForm = () => {
    setCurrentPassword('');
    setNewPassword('');
    setConfirmNewPassword('');
    setShowCurrent(false);
    setShowNew(false);
    setShowConfirm(false);
  };

  const handleClose = () => {
    if (loading) return;
    resetForm();
    onClose();
  };

  const handleChangePassword = async () => {
    if (!currentPassword || !newPassword || !confirmNewPassword) {
      Alert.alert('Required', 'Please fill all fields.');
      return;
    }

    if (newPassword.length < 8) {
      Alert.alert('Invalid Password', 'Password must be at least 8 characters.');
      return;
    }

    if (newPassword !== confirmNewPassword) {
      Alert.alert('Password Mismatch', 'New passwords do not match.');
      return;
    }

    try {
      setLoading(true);

      const response = await API.put('/userinfo/change-password', {
        currentPassword,
        newPassword,
        confirmNewPassword,
      });

      if (response.data.success) {
        Alert.alert('Success', 'Your password has been changed successfully.');
        resetForm();
        onClose();
      }
    } catch (error) {
      Alert.alert(
        'Error',
        error.response?.data?.message || 'Unable to change password.'
      );
    } finally {
      setLoading(false);
    }
  };

  const renderPasswordInput = (
    label,
    placeholder,
    value,
    onChangeText,
    visiblePassword,
    toggleVisibility
  ) => (
    <View style={styles.fieldContainer}>
      <Text style={styles.label}>{label}</Text>

      <View style={styles.inputWrapper}>
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
          secureTextEntry={!visiblePassword}
          value={value}
          onChangeText={onChangeText}
          autoCapitalize="none"
          autoCorrect={false}
        />

        <TouchableOpacity onPress={toggleVisibility}>
          <Ionicons
            name={visiblePassword ? 'eye-off-outline' : 'eye-outline'}
            size={21}
            color="#64748B"
          />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}
      statusBarTranslucent
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>

          <View style={styles.header}>
            <View style={styles.iconContainer}>
              <Ionicons name="lock-closed-outline" size={24} color="#246BFD" />
            </View>

            <TouchableOpacity onPress={handleClose} disabled={loading}>
              <Ionicons name="close-circle-outline" size={27} color="#64748B" />
            </TouchableOpacity>
          </View>

          <Text style={styles.title}>Change Password</Text>

          <Text style={styles.subtitle}>
            Keep your FitLink account secure by updating your password.
          </Text>

          {renderPasswordInput(
            'Current Password',
            'Enter current password',
            currentPassword,
            setCurrentPassword,
            showCurrent,
            () => setShowCurrent(!showCurrent)
          )}

          {renderPasswordInput(
            'New Password',
            'Enter new password',
            newPassword,
            setNewPassword,
            showNew,
            () => setShowNew(!showNew)
          )}

          {renderPasswordInput(
            'Confirm New Password',
            'Re-enter new password',
            confirmNewPassword,
            setConfirmNewPassword,
            showConfirm,
            () => setShowConfirm(!showConfirm)
          )}

          <TouchableOpacity
            style={[styles.updateButton, loading && { opacity: 0.7 }]}
            onPress={handleChangePassword}
            disabled={loading}
            activeOpacity={0.85}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.updateButtonText}>Update Password</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cancelButton}
            onPress={handleClose}
            disabled={loading}
          >
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>

        </View>
      </View>
    </Modal>
  );
};

export default ChangePasswordModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContainer: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 22,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: '#EEF4FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#172B4D',
  },
  subtitle: {
    fontSize: 13,
    color: '#7B8798',
    lineHeight: 20,
    marginTop: 7,
    marginBottom: 17,
  },
  fieldContainer: {
    marginTop: 12,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: '#334155',
    marginBottom: 8,
  },
  inputWrapper: {
    height: 51,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 11,
    paddingHorizontal: 13,
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: '#172B4D',
    paddingVertical: 0,
  },
  updateButton: {
    height: 52,
    backgroundColor: '#246BFD',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 25,
  },
  updateButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  cancelButton: {
    alignItems: 'center',
    paddingVertical: 14,
  },
  cancelButtonText: {
    color: '#64748B',
    fontSize: 14,
    fontWeight: '600',
  },
});
