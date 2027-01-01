
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@react-native-vector-icons/ionicons';

const TermsAndConditionsScreen = ({ navigation }) => {

  const PolicySection = ({ title, children }) => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <Text style={styles.sectionText}>{children}</Text>
    </View>
  );

  return (
    <View style={styles.container} edges={['top']}>

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={23} color="#1A1A1A" />
        </TouchableOpacity>

        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Terms & Conditions</Text>
          <Text style={styles.headerSubtitle}>
            Please read before using FitLink
          </Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        {/* Intro Card */}
        <View style={styles.introCard}>
          <View style={styles.introIcon}>
            <Ionicons name="document-text" size={30} color="#246BFD" />
          </View>

          <Text style={styles.introTitle}>
            FitLink Terms & Conditions
          </Text>

          <Text style={styles.updatedText}>
            Last Updated: January 1, 2027
          </Text>

          <Text style={styles.introDescription}>
            Welcome to FitLink! These Terms and Conditions explain the rules
            and guidelines for using our fitness application. By accessing
            or using FitLink, you agree to these terms.
          </Text>
        </View>

        <PolicySection title="1. Acceptance of Terms">
          {'By creating an account, accessing, or using FitLink, you agree to comply with these Terms and Conditions. If you do not agree with any part of these terms, please discontinue using the application.'}
        </PolicySection>

        <PolicySection title="2. About FitLink">
          {'FitLink is a fitness tracking application designed to help users manage their workouts, track exercise progress, monitor daily steps, and record nutrition information.\n\n'}
          {'Features may change, improve, or be discontinued over time.'}
        </PolicySection>

        <PolicySection title="3. User Accounts">
          {'To access certain features, you may need to create an account.\n\n'}
          {'You agree to:\n\n'}
          {'• Provide accurate and up-to-date information.\n'}
          {'• Keep your login credentials secure.\n'}
          {'• Not share your account with unauthorized users.\n'}
          {'• Notify us if you suspect unauthorized account access.\n\n'}
          {'You are responsible for activities performed through your account.'}
        </PolicySection>

        <PolicySection title="4. Acceptable Use">
          {'You agree not to:\n\n'}
          {'• Use FitLink for illegal or unauthorized purposes.\n'}
          {'• Attempt to access another user’s account.\n'}
          {'• Disrupt or interfere with application functionality.\n'}
          {'• Reverse engineer or misuse the application.\n'}
          {'• Upload harmful, misleading, or unauthorized content.\n'}
          {'• Attempt to compromise our servers or security systems.\n\n'}
          {'We reserve the right to restrict access if these terms are violated.'}
        </PolicySection>

        <PolicySection title="5. Fitness and Health Disclaimer">
          {'FitLink is intended for general fitness tracking and informational purposes only. It is not a medical application and does not provide medical advice, diagnosis, or treatment.\n\n'}
          {'Workout suggestions, exercise tracking, calorie estimates, step counts, and nutritional information may not always be completely accurate.\n\n'}
          {'Always consider your physical condition before starting an exercise program. Consult a qualified healthcare professional before making significant changes to your exercise or diet routine, especially if you have health concerns.\n\n'}
          {'You are responsible for exercising safely and stopping any activity that causes pain, dizziness, or discomfort.'}
        </PolicySection>

        <PolicySection title="6. Nutrition Information">
          {'Nutrition values displayed in FitLink are provided for general informational purposes. Actual nutritional values may vary depending on food brands, preparation methods, quantities, and other factors.\n\n'}
          {'Do not rely solely on FitLink for medical dietary decisions or treatment plans.'}
        </PolicySection>

        <PolicySection title="7. Notifications and Permissions">
          {'FitLink may request permissions such as notifications and physical activity access to provide application features.\n\n'}
          {'You can manage available permissions through the application or your device settings. Disabling permissions may limit certain features.'}
        </PolicySection>

        <PolicySection title="8. Third-Party Services">
          {'FitLink may integrate with third-party services such as Google Sign-In and Firebase.\n\n'}
          {'Your use of those services may also be subject to their respective terms and policies. We are not responsible for services operated independently by third parties.'}
        </PolicySection>

        <PolicySection title="9. Intellectual Property">
          {'The FitLink application, including its design, branding, logos, content, and software, is protected by applicable intellectual property laws.\n\n'}
          {'You may not copy, reproduce, distribute, modify, or commercially exploit any part of FitLink without prior written permission, except where permitted by law.'}
        </PolicySection>

        <PolicySection title="10. Service Availability">
          {'We aim to keep FitLink available and functioning properly. However, we do not guarantee uninterrupted access or error-free operation.\n\n'}
          {'The application may occasionally be unavailable due to maintenance, technical problems, updates, or circumstances beyond our control.'}
        </PolicySection>

        <PolicySection title="11. Limitation of Liability">
          {'To the extent permitted by applicable law, FitLink and its developers shall not be liable for indirect or consequential losses arising from the use of the application.\n\n'}
          {'We are not responsible for injuries, health issues, or losses resulting from workouts, dietary decisions, inaccurate tracking information, or misuse of the application.\n\n'}
          {'Nothing in these terms excludes liability that cannot legally be excluded.'}
        </PolicySection>

        <PolicySection title="12. Account Suspension and Termination">
          {'We may suspend or restrict access to FitLink if a user violates these Terms and Conditions or engages in activities that threaten the security or proper operation of the application.\n\n'}
          {'You may stop using FitLink and request account deletion subject to our Privacy Policy and applicable laws.'}
        </PolicySection>

        <PolicySection title="13. Changes to These Terms">
          {'We may update these Terms and Conditions from time to time. Updated terms will be displayed within the application or through another appropriate communication method.\n\n'}
          {'Continued use of FitLink after changes take effect constitutes acceptance of the revised terms, where permitted by law.'}
        </PolicySection>

        <PolicySection title="14. Governing Law">
          {'These Terms and Conditions shall be governed by the applicable laws of India, subject to any mandatory legal protections available to users.'}
        </PolicySection>

        <PolicySection title="15. Contact Us">
          {'If you have any questions regarding these Terms and Conditions, please contact us:\n\n'}
          {'App Name: FitLink\n'}
          {'Developer: FitLink Team\n'}
          {'Email: [Your official support email address]'}
        </PolicySection>

        {/* Footer */}
        <View style={styles.footer}>
          <Ionicons name="fitness" size={22} color="#246BFD" />

          <Text style={styles.footerTitle}>FitLink</Text>

          <Text style={styles.footerText}>
            Your Fitness. Your Progress. Your Journey.
          </Text>

          <Text style={styles.copyright}>
            © 2027 FitLink. All rights reserved.
          </Text>
        </View>

      </ScrollView>
    </View>
  );
};

export default TermsAndConditionsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9FC',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 14,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#EDF0F5',
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: '#F2F5FA',
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerContent: {
    marginLeft: 14,
    flex: 1,
  },

  headerTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#172033',
  },

  headerSubtitle: {
    fontSize: 12,
    color: '#8993A5',
    marginTop: 3,
  },

  scrollContent: {
    padding: 18,
    paddingBottom: 35,
  },

  introCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E8EDF5',
  },

  introIcon: {
    width: 54,
    height: 54,
    borderRadius: 16,
    backgroundColor: '#EAF1FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },

  introTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#172033',
  },

  updatedText: {
    fontSize: 12,
    color: '#8993A5',
    marginTop: 7,
  },

  introDescription: {
    fontSize: 14,
    color: '#667085',
    lineHeight: 23,
    marginTop: 14,
  },

  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 17,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: '#EDF0F5',
  },

  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#246BFD',
    marginBottom: 11,
  },

  sectionText: {
    fontSize: 13.5,
    color: '#586174',
    lineHeight: 23,
  },

  footer: {
    alignItems: 'center',
    paddingVertical: 25,
  },

  footerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#172033',
    marginTop: 7,
  },

  footerText: {
    fontSize: 12,
    color: '#8993A5',
    marginTop: 5,
  },

  copyright: {
    fontSize: 11,
    color: '#A0A8B5',
    marginTop: 13,
  },
});
