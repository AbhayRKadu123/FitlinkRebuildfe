
import React, { use, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Alert,
} from 'react-native';
import ProfileOverviewCard from '../../components/ProfileScreenComponent/ProfileOverviewCard.js';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { Image } from 'react-native';
import ImagePicker from 'react-native-image-crop-picker';
// import Ionicons from 'react-native-vector-icons/Ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GetUserDetail } from "../../utils/GetUserDetail.js"
import { removeData } from "../../storage/storage.js"
import Toast from 'react-native-toast-message';
import NotificationPage from './ProfileScreenSubscreens/NotificationPage.js';
import ChangePasswordModal from "../../../src/components/ChangePasswordModal.js"
import DailyStepGoalModal from '../../components/DailyStepGoalModal.js';
import {
  // ScrollView,
  RefreshControl,
} from 'react-native';
import API from '../../api/api.js';
const ProfileScreen = ({ navigation }) => {
  const [showStepGoal, setShowStepGoal] = useState(false);
  const [Goal, setGoal] = useState(0);
  const [fitnessExpanded, setFitnessExpanded] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [changePasswordVisible, setChangePasswordVisible] = useState(false);
  const [generalExpanded, setGeneralExpanded] = useState(false);
  const [profileImage, setProfileImage] = useState(
    userdetail?.profileImage || user?.profileImage || null
  );
const [posts, setPosts] = useState([]);
// useEffect(() => {
//   fetchUserPosts();
// } , []);

   const fetchUserPosts = async () => {
  try {
    const postsResponse = await API.get(
      '/userinfo/my-activity?type=posts&page=1&limit=3'
    );

    if (postsResponse.data.success) {
      setPosts(postsResponse.data.posts);
    }
  } catch (error) {
    console.log(
      'Fetch User Posts Error:',
      error.response?.data || error.message
    );
  }
}
  // Sample profile data for now
  const [user] = useState({
    name: 'Abhay Kadu',
    email: 'abhay@example.com',
    workouts: 28,
    totalReps: '1.2k',
    totalWeight: '7.5k kg',
    goal: 'Build Strength',
    calories: '2000 kcal',
    protein: '150g Protein',
  });
  let [userdetail, setuserdetail] = useState(null)

  useEffect(() => {
    // Alert.alert(userdetail?.profileImage)
    if (userdetail?.profileImage.trim() != "") {
      setProfileImage(userdetail?.profileImage)

    }

  }, [userdetail])
  const uploadProfileImage = async (image) => {
    try {
      const formData = new FormData();

      formData.append('profileImage', {
        uri: image.path,
        type: image.mime || 'image/jpeg',
        name: image.filename || `profile-${Date.now()}.jpg`,
      });

      const response = await API.put(
        '/userinfo/profile-image',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      if (response.data.success) {
        setProfileImage(response.data.profileImage);
        Toast.show({
          type: 'success',
          text1: 'Success',
          text2: 'Profile photo updated successfully!',
          position: 'top', // or 'top'
          visibilityTime: 3000,
        });
      }
    } catch (error) {
      console.log(
        'Profile image upload error:',
        error.response?.data || error.message
      );

      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: error.message || 'Unable to upload profile photo.',
        position: 'bottom', // or 'top'
        visibilityTime: 4000,
      });

    }
  };
  const handleEditProfile = () => {
    ImagePicker.openPicker({
      width: 500,
      height: 500,
      cropping: true,
      cropperCircleOverlay: true,
      compressImageQuality: 0.8,
      mediaType: 'photo',
    })
      .then(image => {
        uploadProfileImage(image);
      })
      .catch(error => {
        if (error.code !== 'E_PICKER_CANCELLED') {
          console.log('Image picker error:', error);
        }
      });
  };
  useEffect(() => {
    setGoal(userdetail?.stepgoal || 10000); // Set the initial goal when userdetail changes
  }, [userdetail]);
  // useEffect(() => {
  //     // const unsubscribe = navigation.addListener('focus', () => {
  //       fetchUserDetails();
  //     },[])
  const fetchUserDetails = async () => {
    try {
      setPosts([]); // Clear the posts before fetching new ones
      const response = await GetUserDetail();
      setuserdetail(response.user)
      const Response = await API.get('/userinfo/getweightstatistics');
fetchUserPosts()
      if (Response.data.success) {
        setuserdetail(prev => ({
          ...prev,
          ...Response.data.data
        }));
      }
      if (response.success) {
        console.log('User Details:', response.user);
      }
    } catch (error) {
      console.log('Failed to fetch user details');
    }
  };
  const handleLogout = () => {
    removeData('token');
    Toast.show({
      type: 'success',
      text1: 'User logged out successfully.',
      text2: 'Thanks for using our app!❤️',
      position: 'top',
      visibilityTime: 2500,
    });
    return navigation?.replace('Auth');

  };

  const handleMenuPress = (title) => {
    if (title == "About FitLink") {
      navigation.navigate("AboutFitlink")

    } else if (title == "Help & Support") {
      navigation.navigate("HelpAndSupport")

      // HelpAndSupport
    }
    else if (title == 'Notifications') {
      // setting
      navigation.navigate("NotificationPage")



    } else if (title == 'App Settings') {
      // NotificationPage
      navigation.navigate("setting")


    } else if (title == "Nutritionprofile") {
      navigation.navigate("Nutritionprofile")
    }
    else if (title == "MyGoalScreen") {
      navigation.navigate("MyGoalScreen")
    }
    else if (title == "StepGoalScreen") {
      setShowStepGoal(true)
    }

    // MyGoalScreen
    // MyGoalScreen
    else {
      Alert.alert(title, `${title} functionality coming soon!`);
    }
  };
  const onRefresh = () => {
    setRefreshing(true);
    fetchUserDetails().finally(() => setRefreshing(false));
    setPosts([]); // Clear the posts before fetching new ones
  }
  useEffect(() => {
    fetchUserDetails()
    fetchUserPosts().finally(() => setRefreshing(false));

  }, [])

  const ProfileStat = ({ icon, value, label, color }) => (
    <View style={styles.statCard}>
      <Ionicons name={icon} size={23} color={color} />
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );

  const MenuItem = ({ icon, title, subtitle, onPress, color = '#246BFD' }) => (
    <TouchableOpacity
      style={styles.menuItem}
      activeOpacity={0.7}
      onPress={onPress}
    >
      <View style={[styles.menuIcon, { backgroundColor: color + '15' }]}>
        <Ionicons name={icon} size={21} color={color} />
      </View>

      <View style={styles.menuTextContainer}>
        <Text style={styles.menuTitle}>{title}</Text>
        {subtitle ? (
          <Text style={styles.menuSubtitle}>{subtitle}</Text>
        ) : null}
      </View>

      <Ionicons name="chevron-forward" size={20} color="#9AA4B7" />
    </TouchableOpacity>
  );

  return (
    // <SafeAreaView style={styles.container} edges={['top']}>
    <>
      <StatusBar
        backgroundColor="#246BFD"
        barStyle="light-content"
      />
      <DailyStepGoalModal
        visible={showStepGoal}
        onClose={() => setShowStepGoal(false)}
        // Goal={Goal}
        onUpdate={(newGoal) => {
          setGoal(parseInt(newGoal)); // Update the local state with the new goal
          console.log('New daily step goal:', newGoal);
        }}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#2563EB']}
            progressBackgroundColor="#FFFFFF"
            size="default"
          />
        }
      >
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <View style={styles.topBar}>
            <Text style={styles.headerTitle}>My Profile</Text>

            <TouchableOpacity
              style={styles.settingsButton}
              onPress={() => handleMenuPress('App Settings')}
            >
              <Ionicons name="settings-outline" size={23} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          {/* Avatar */}
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              {profileImage ? (
                <Image
                  source={{ uri: profileImage }}
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: 100,
                  }}
                />
              ) : (
                <Ionicons
                  name="person"
                  size={54}
                  color="#246BFD"
                />
              )}
            </View>

            <TouchableOpacity
              style={styles.editAvatarButton}
              onPress={handleEditProfile}
            >
              <Ionicons name="camera" size={15} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          <Text style={styles.userName}>{userdetail?.name || user.name}</Text>
          <Text style={styles.userEmail}>{userdetail?.email || user.email}</Text>

          <View style={styles.taglineContainer}>
            <Text style={styles.tagline}>Stronger Every Day</Text>
            <Ionicons name="barbell" size={16} color="#FFFFFF" />
          </View>
        </View>

        {/* Statistics */}
        <View style={styles.statsContainer}>
          {/* <ProfileStat
            icon="barbell-outline"
            value={userdetail?.totalWorkouts ?? 0}
            label="Workouts"
            color="#246BFD"
          />

          <ProfileStat
            icon="trophy-outline"
            value={`${userdetail?.totalReps ?? 0}`}
            label="Total Reps"
            color="#F5A623"
          />

          <ProfileStat
            icon="star-outline"
            value={`${(userdetail?.totalWeightLifted ?? 0).toLocaleString('en-IN')} kg`}
            label="Weight Lifted"
            color="#F5A623"
          /> */}
          <ProfileStat
            icon="people-outline"
            value={userdetail?.totalFollowers ?? 0}
            label="Followers"
            color="#246BFD"
          />

          <ProfileStat
            icon="person-add-outline"
            value={userdetail?.totalFollowing ?? 0}
            label="Following"
            color="#20A66B"
          />

          <ProfileStat
            icon="images-outline"
            value={userdetail?.totalPosts ?? 0}
            label="Posts"
            color="#F5A623"
          />

        </View>
        <ProfileOverviewCard
          totalWeightLifted={userdetail?.totalWeightLifted ? `${(userdetail.totalWeightLifted).toLocaleString('en-IN')} kg` : '0 kg'}
          totalWorkouts={userdetail?.totalWorkouts ?? 0}
          totalReps={userdetail?.totalReps ? `${(userdetail.totalReps).toLocaleString('en-IN')}` : '0'}
          posts={posts || [
            { _id: '1', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhQrwC_4K87ak0I1MdrDU2lBxXeBDaB1lIuBg8IGEefg&s=10' },
            { _id: '2', image: 'https://images.ctfassets.net/hrltx12pl8hq/5596z2BCR9KmT1KeRBrOQa/4070fd4e2f1a13f71c2c46afeb18e41c/shutterstock_451077043-hero1.jpg?fit=fill&w=600&h=400' },
            { _id: '3', image: 'https://www.adobe.com/creativecloud/photography/discover/media_131179edca5f92db203e2b78cb8a308605afbc958.png?width=1200&format=pjpg&optimize=medium' },
            // { _id: '4', image: 'https://example.com/post4.jpg' },
          ]}
          onViewMore={() => navigation.navigate('AllPosts')}
          onPostPress={(post) => navigation.navigate('PostDetails', { post })}
        />

        {/* My Goals */}
     <View style={styles.sectionCard}>

  {/* DROPDOWN HEADER */}
  <TouchableOpacity
    style={styles.dropdownHeader}
    activeOpacity={0.7}
    onPress={() => setFitnessExpanded(prev => !prev)}
  >
    <View>
      <Text style={styles.sectionHeading}>Your Fitness</Text>
      <Text style={styles.dropdownSubtitle}>
        Goals, nutrition and daily activity
      </Text>
    </View>

    <Ionicons
      name={fitnessExpanded ? "chevron-up" : "chevron-down"}
      size={22}
      color="#246BFD"
    />
  </TouchableOpacity>

  {/* DROPDOWN CONTENT */}
  {fitnessExpanded && (
    <View style={styles.dropdownContent}>

      <MenuItem
        icon="locate-outline"
        title="My Goals"
        subtitle={userdetail?.goal || "Build Strength"}
        onPress={() => handleMenuPress('MyGoalScreen')}
      />

      <View style={styles.menuDivider} />

      <MenuItem
        icon="nutrition-outline"
        title="Nutrition Profile"
        subtitle={`${userdetail?.nutritionProfile?.calories || 0} cal • ${userdetail?.nutritionProfile?.protein || 0}g Protein`}
        color="#20A66B"
        onPress={() => handleMenuPress('Nutritionprofile')}
      />

      <View style={styles.menuDivider} />

      <MenuItem
        icon="footsteps-outline"
        title="Daily Step Goal"
        subtitle={`${userdetail?.stepGoal || 10000} steps`}
        onPress={() => handleMenuPress('StepGoalScreen')}
      />

    </View>
  )}

</View>

        {/* App Settings */}
       <View style={styles.sectionCard}>

  {/* DROPDOWN HEADER */}
  <TouchableOpacity
    style={styles.dropdownHeader}
    activeOpacity={0.7}
    onPress={() => setGeneralExpanded(prev => !prev)}
  >
    <View>
      <Text style={styles.sectionHeading}>General</Text>
      <Text style={styles.dropdownSubtitle}>
        Settings, notifications and support
      </Text>
    </View>

    <Ionicons
      name={generalExpanded ? "chevron-up" : "chevron-down"}
      size={22}
      color="#246BFD"
    />
  </TouchableOpacity>

  {/* DROPDOWN CONTENT */}
  {generalExpanded && (
    <View style={styles.dropdownContent}>

      <MenuItem
        icon="settings-outline"
        title="App Settings"
        onPress={() => handleMenuPress('App Settings')}
      />

      <View style={styles.menuDivider} />

      <MenuItem
        icon="notifications-outline"
        title="Notifications"
        onPress={() => handleMenuPress('Notifications')}
      />

      <View style={styles.menuDivider} />

      <MenuItem
        icon="help-circle-outline"
        title="Help & Support"
        onPress={() => handleMenuPress('Help & Support')}
      />

      <View style={styles.menuDivider} />

      <MenuItem
        icon="information-circle-outline"
        title="About FitLink"
        subtitle="Version 1.0.0"
        onPress={() => handleMenuPress('About FitLink')}
      />

    </View>
  )}

</View>

        {/* Logout */}
        <TouchableOpacity
          style={styles.logoutButton}
          activeOpacity={0.8}
          onPress={handleLogout}
        >
          <Ionicons name="log-out-outline" size={21} color="#246BFD" />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>

        <Text style={styles.footerText}>
          Made with ❤️ for your fitness journey
        </Text>

        <View style={{ height: 25 }} />
      </ScrollView>
    </>

  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FC',
  },

  scrollContent: {
    paddingBottom: 15,
  },

  // Profile Header
  profileHeader: {
    backgroundColor: '#246BFD',
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 35,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    alignItems: 'center',
  },

  topBar: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 22,
  },

  headerTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  dropdownHeader: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingVertical: 5,
},

dropdownSubtitle: {
  fontSize: 12,
  color: '#8A94A6',
  marginTop: 4,
},

dropdownContent: {
  marginTop: 12,
},

  settingsButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarContainer: {
    position: 'relative',
    marginBottom: 12,
  },

  avatar: {
    width: 108,
    height: 108,
    borderRadius: 54,
    backgroundColor: '#FFFFFF',
    borderWidth: 4,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  editAvatarButton: {
    position: 'absolute',
    bottom: 2,
    right: 0,
    width: 31,
    height: 31,
    borderRadius: 16,
    backgroundColor: '#14264D',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  userName: {
    fontSize: 23,
    fontWeight: '800',
    color: '#FFFFFF',
    marginTop: 5,
  },

  userEmail: {
    fontSize: 13,
    color: '#DCE7FF',
    marginTop: 5,
  },

  taglineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginTop: 13,
  },

  tagline: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },

  // Statistics
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginTop: -18,
    gap: 10,
  },

  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    paddingVertical: 17,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#AAB5CC',
    shadowOpacity: 0.10,
    shadowRadius: 7,
    shadowOffset: { width: 0, height: 3 },
  },

  statValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#172343',
    marginTop: 9,
  },

  statLabel: {
    fontSize: 10,
    color: '#7C87A1',
    marginTop: 4,
    textAlign: 'center',
  },

  // Sections
  sectionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 19,
    marginHorizontal: 18,
    marginTop: 20,
    paddingHorizontal: 15,
    paddingTop: 16,
    paddingBottom: 5,
    elevation: 2,
    shadowColor: '#AAB5CC',
    shadowOpacity: 0.08,
    shadowRadius: 7,
    shadowOffset: { width: 0, height: 2 },
  },

  sectionHeading: {
    fontSize: 16,
    fontWeight: '800',
    color: '#172343',
    marginBottom: 8,
  },

  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13,
  },

  menuIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },

  menuTextContainer: {
    flex: 1,
    marginLeft: 13,
  },

  menuTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#172343',
  },

  menuSubtitle: {
    fontSize: 11,
    color: '#8490A9',
    marginTop: 4,
  },

  menuDivider: {
    height: 1,
    backgroundColor: '#EDF0F6',
    marginLeft: 55,
  },

  // Logout
  logoutButton: {
    height: 51,
    borderRadius: 15,
    borderWidth: 1.5,
    borderColor: '#246BFD',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 18,
    marginTop: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },

  logoutText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#246BFD',
  },

  footerText: {
    textAlign: 'center',
    fontSize: 11,
    color: '#9AA4B7',
    marginTop: 19,
  },
});
