
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  TextInput,
  ScrollView,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {
  // Keep your existing imports
  ActivityIndicator,
} from 'react-native';
import API from '../../../api/api'; // Adjust the path as necessary
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';
import ImagePicker from 'react-native-image-crop-picker';
import Toast from 'react-native-toast-message';

const AddPostScreen = ({ navigation }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [caption, setCaption] = useState('');
  const [loading, setLoading] = useState(false);

  // Select image
  const handleSelectImage = async () => {
    try {
      const image = await ImagePicker.openPicker({
        mediaType: 'photo',
        cropping: true,
        width: 1080,
        height: 1080,
        compressImageQuality: 0.85,
      });

      setSelectedImage({
        uri: image.path,
        mime: image.mime,
        filename: image.filename || `post_${Date.now()}.jpg`,
      });
    } catch (error) {
      if (error.code !== 'E_PICKER_CANCELLED') {
        Toast.show({
          type: 'error',
          text1: 'Unable to select image',
          text2: 'Please try again.',
        });
      }
    }
  };

  // Remove image
  const handleRemoveImage = () => {
    setSelectedImage(null);
  };

  // Dummy post action
  const handleCreatePost = async () => {
  if (!selectedImage) {
    Toast.show({
      type: 'error',
      text1: 'Select an image',
      text2: 'Please add an image to your post.',
    });
    return;
  }

  try {
    setLoading(true);

    const formData = new FormData();

    formData.append('image', {
      uri: selectedImage.uri,
      type: selectedImage.mime || 'image/jpeg',
      name: selectedImage.filename || `post_${Date.now()}.jpg`,
    });

    formData.append('caption', caption.trim());

    const response = await API.post(
  '/posts/newpost?postType=image',
  formData,
  {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  }
);

    if (response.data.success) {
      Toast.show({
        type: 'success',
        text1: 'Post created!',
        text2: 'Your post has been shared successfully.',
      });

      setSelectedImage(null);
      setCaption('');

      navigation.goBack();
    }

  } catch (error) {
    console.log(
      'Create Post Error:',
      error.response?.data || error.message
    );

    Toast.show({
      type: 'error',
      text1: 'Unable to create post',
      text2: error.response?.data?.message || 'Please try again.',
    });

  } finally {
    setLoading(false);
  }
};

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#FFFFFF"
        barStyle="dark-content"
      />

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons
            name="arrow-back"
            size={23}
            color="#172B4D"
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Create Post</Text>

        <View style={{ width: 35 }} />
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
        >

          {/* IMAGE SECTION */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Add Photo</Text>
            <Text style={styles.sectionSubtitle}>
              Share your fitness journey
            </Text>
          </View>

          {selectedImage ? (
            <View style={styles.imagePreviewContainer}>
              <Image
                source={{ uri: selectedImage.uri }}
                style={styles.imagePreview}
                resizeMode="cover"
              />

              <View style={styles.imageActions}>
                <TouchableOpacity
                  style={styles.imageActionButton}
                  onPress={handleSelectImage}
                >
                  <Ionicons
                    name="create-outline"
                    size={17}
                    color="#FFFFFF"
                  />
                  <Text style={styles.imageActionText}>Change</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.imageActionButton,
                    styles.removeButton,
                  ]}
                  onPress={handleRemoveImage}
                >
                  <Ionicons
                    name="trash-outline"
                    size={17}
                    color="#FFFFFF"
                  />
                  <Text style={styles.imageActionText}>Remove</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.imagePicker}
              activeOpacity={0.8}
              onPress={handleSelectImage}
            >
              <View style={styles.uploadIcon}>
                <Ionicons
                  name="cloud-upload-outline"
                  size={35}
                  color="#246BFD"
                />
              </View>

              <Text style={styles.uploadTitle}>
                Select a Photo
              </Text>

              <Text style={styles.uploadSubtitle}>
                Choose a photo from your gallery
              </Text>

              <View style={styles.selectButton}>
                <Ionicons
                  name="images-outline"
                  size={17}
                  color="#FFFFFF"
                />
                <Text style={styles.selectButtonText}>
                  Open Gallery
                </Text>
              </View>
            </TouchableOpacity>
          )}

          {/* CAPTION SECTION */}
          <View style={styles.captionSection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Write a Caption</Text>
              <Text style={styles.characterCount}>
                {caption.length}/2200
              </Text>
            </View>

            <TextInput
              style={styles.captionInput}
              placeholder="What's happening in your fitness journey?"
              placeholderTextColor="#A0A8B5"
              multiline
              textAlignVertical="top"
              maxLength={2200}
              value={caption}
              onChangeText={setCaption}
            />
          </View>

          {/* POST PREVIEW */}
          <View style={styles.previewInfo}>
            <Ionicons
              name="information-circle-outline"
              size={19}
              color="#246BFD"
            />

            <Text style={styles.previewInfoText}>
              Your post will be visible on your FitLink profile.
            </Text>
          </View>

          {/* CREATE POST BUTTON */}
          <TouchableOpacity
  style={[
    styles.postButton,
    (!selectedImage || loading) && styles.disabledButton,
  ]}
  activeOpacity={0.8}
  disabled={!selectedImage || loading}
  onPress={handleCreatePost}
>
  {loading ? (
    <ActivityIndicator color="#FFFFFF" />
  ) : (
    <>
      <Ionicons
        name="paper-plane-outline"
        size={19}
        color="#FFFFFF"
      />

      <Text style={styles.postButtonText}>
        Share Post
      </Text>
    </>
  )}
</TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

export default AddPostScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  header: {
    height: 55,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF1F5',
  },

  backButton: {
    width: 35,
    height: 35,
    justifyContent: 'center',
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#172B4D',
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 35,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 13,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#172B4D',
  },

  sectionSubtitle: {
    fontSize: 12,
    color: '#8A94A6',
    marginTop: 5,
    marginBottom: 15,
  },

  characterCount: {
    fontSize: 12,
    color: '#8A94A6',
    fontWeight: '600',
  },

  imagePicker: {
    height: 280,
    borderWidth: 1.5,
    borderColor: '#C9D9FA',
    borderStyle: 'dashed',
    borderRadius: 17,
    backgroundColor: '#F7F9FF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  uploadIcon: {
    width: 65,
    height: 65,
    borderRadius: 20,
    backgroundColor: '#E8F0FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },

  uploadTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#172B4D',
  },

  uploadSubtitle: {
    fontSize: 12,
    color: '#8A94A6',
    marginTop: 6,
  },

  selectButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: '#246BFD',
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 10,
    marginTop: 18,
  },

  selectButtonText: {
    fontSize: 13,
    color: '#FFFFFF',
    fontWeight: '700',
  },

  imagePreviewContainer: {
    height: 320,
    borderRadius: 17,
    overflow: 'hidden',
    backgroundColor: '#F1F4F9',
  },

  imagePreview: {
    width: '100%',
    height: '100%',
  },

  imageActions: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    flexDirection: 'row',
    gap: 9,
  },

  imageActionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(36,107,253,0.95)',
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 9,
  },

  removeButton: {
    backgroundColor: 'rgba(220,53,69,0.95)',
  },

  imageActionText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },

  captionSection: {
    marginTop: 25,
  },

  captionInput: {
    minHeight: 145,
    borderWidth: 1,
    borderColor: '#E5EAF2',
    borderRadius: 14,
    padding: 14,
    fontSize: 14,
    color: '#172B4D',
    backgroundColor: '#FAFBFD',
    lineHeight: 21,
  },

  previewInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F6FF',
    padding: 13,
    borderRadius: 11,
    marginTop: 20,
    gap: 9,
  },

  previewInfoText: {
    flex: 1,
    fontSize: 12,
    color: '#52627A',
  },

  postButton: {
    height: 52,
    backgroundColor: '#246BFD',
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 9,
    marginTop: 22,
    elevation: 3,
  },

  disabledButton: {
    backgroundColor: '#9BB9F5',
  },

  postButtonText: {
    fontSize: 15,
    color: '#FFFFFF',
    fontWeight: '800',
  },
});
