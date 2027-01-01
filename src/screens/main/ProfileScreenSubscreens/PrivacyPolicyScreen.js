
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

const PrivacyPolicyScreen = ({ navigation }) => {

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
          <Text style={styles.headerTitle}>Privacy Policy</Text>
          <Text style={styles.headerSubtitle}>
            Your privacy matters to us
          </Text>
        </View>
      </View>

      {/* Content */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        <View style={styles.introCard}>
          <View style={styles.introIcon}>
            <Ionicons name="shield-checkmark" size={30} color="#246BFD" />
          </View>

          <Text style={styles.introTitle}>FitLink Privacy Policy</Text>

          <Text style={styles.updatedText}>
            Last Updated: January 1, 2027
          </Text>

          <Text style={styles.introDescription}>
            Your privacy is important to us. This policy explains how
            FitLink collects, uses, stores, and protects your information
            when you use our application.
          </Text>
        </View>

        <PolicySection title="1. Information We Collect">
          {'FitLink may collect the following information:\n\n'}
          {'Personal Information:\n'}
          {'• Name and email address\n'}
          {'• Account authentication information\n'}
          {'• Age, height, weight, and fitness goals, if provided\n\n'}
          {'Fitness Information:\n'}
          {'• Workout routines and exercise history\n'}
          {'• Exercise sets, repetitions, and weights\n'}
          {'• Workout duration and progress\n\n'}
          {'Nutrition Information:\n'}
          {'• Food items and quantities logged\n'}
          {'• Calories, protein, carbohydrates, and fats\n\n'}
          {'Activity Information:\n'}
          {'• Daily step counts and activity goals\n\n'}
          {'Device Information:\n'}
          {'• Device information and notification tokens\n'}
          {'• Basic application diagnostics and error information'}
        </PolicySection>

        <PolicySection title="2. How We Use Your Information">
          {'We use your information to:\n\n'}
          {'• Create and manage your account.\n'}
          {'• Provide fitness and workout tracking.\n'}
          {'• Save and display workout history.\n'}
          {'• Track nutrition and calorie intake.\n'}
          {'• Monitor daily steps and fitness progress.\n'}
          {'• Send notifications and reminders when enabled.\n'}
          {'• Improve application performance and user experience.\n'}
          {'• Maintain application security.'}
        </PolicySection>

        <PolicySection title="3. Google Sign-In">
          {'FitLink may offer Google Sign-In. When you use this feature, we may receive information provided by Google, such as your name, email address, and Google account identifier. This information is used to authenticate your account and provide access to FitLink.\n\n'}
          {'Your use of Google Sign-In is also subject to Google’s Privacy Policy.'}
        </PolicySection>

        <PolicySection title="4. Push Notifications">
          {'FitLink may send notifications about workouts, fitness goals, reminders, and application updates.\n\n'}
          {'We use Firebase Cloud Messaging (FCM) to deliver push notifications. You can manage FitLink notification preferences through the application and your device settings.'}
        </PolicySection>

        <PolicySection title="5. Data Storage and Security">
          {'We use appropriate technical and organizational measures to protect your information against unauthorized access, alteration, disclosure, or destruction.\n\n'}
          {'Your information may be stored on secure servers and third-party infrastructure used to operate FitLink. However, no method of electronic storage or internet transmission is completely secure.'}
        </PolicySection>

        <PolicySection title="6. Sharing of Information">
          {'FitLink does not sell your personal information.\n\n'}
          {'We may share limited information with service providers when necessary to operate the application, including:\n\n'}
          {'• Cloud hosting and database providers.\n'}
          {'• Firebase services.\n'}
          {'• Other technical services required for application functionality.'}
        </PolicySection>

        <PolicySection title="7. Data Retention and Account Deletion">
          {'We retain your information for as long as necessary to provide FitLink services and fulfill applicable legal requirements.\n\n'}
          {'You may request deletion of your account and associated personal information by contacting us. Some information may need to be retained where required by law or for legitimate security purposes.'}
        </PolicySection>

        <PolicySection title="8. Children's Privacy">
          {'FitLink is not intended for children under the age of 13. We do not knowingly collect personal information from children under 13. If we become aware of such collection, we will take appropriate steps to delete the information.'}
        </PolicySection>

        <PolicySection title="9. Third-Party Services">
          {'FitLink may use third-party services to provide application functionality. These services may have their own privacy policies and data-handling practices. We encourage users to review their respective policies.'}
        </PolicySection>

        <PolicySection title="10. Your Privacy Rights">
          {'Depending on applicable laws, you may have the right to:\n\n'}
          {'• Request access to your personal information.\n'}
          {'• Request correction of inaccurate information.\n'}
          {'• Request deletion of your account and personal information.\n'}
          {'• Withdraw optional permissions.\n'}
          {'• Ask questions about how your information is processed.'}
        </PolicySection>

        <PolicySection title="11. Changes to This Policy">
          {'We may update this Privacy Policy from time to time. Any changes will be reflected on this page with an updated Last Updated date.'}
        </PolicySection>

        <PolicySection title="12. Contact Us">
          {'If you have questions, concerns, or requests regarding this Privacy Policy, please contact us:\n\n'}
          {'App Name: FitLink\n'}
          {'Developer: FitLink Team\n'}
          {'Email: [Your official support email]'}
        </PolicySection>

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

export default PrivacyPolicyScreen;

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
