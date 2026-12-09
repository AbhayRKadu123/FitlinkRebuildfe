
import React, { useState, useEffect } from 'react';

import {
    Modal,
    View,
    Text,
    Image,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
} from 'react-native';

import YoutubePlayer from 'react-native-youtube-iframe';
import { Ionicons } from '@react-native-vector-icons/ionicons';

// Extract YouTube video ID from different URL formats
const getYoutubeVideoId = (url) => {
    if (!url) return null;

    const match = url.match(
        /(?:youtube\.com\/(?:watch\?.*v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
    );

    return match ? match[1] : null;
};

const ExercisePreviewModal = ({
    visible,
    onClose,
    name,
    description,
    imageUrl,
    videoUrl,
}) => {
    const [mediaType, setMediaType] = useState('image');
    const [playing, setPlaying] = useState(false);
    const [muted, setMuted] = useState(false);
    const [speed, setSpeed] = useState(1);

    const speeds = [0.5, 0.75, 1, 1.25, 1.5, 2];

    const videoId = getYoutubeVideoId(videoUrl);

    useEffect(() => {
        if (visible) {
            setMediaType('image');
            setPlaying(false);
            setMuted(false);
            setSpeed(1);
        } else {
            setPlaying(false);
        }
    }, [visible]);

    const handleVideoStateChange = (state) => {
        if (state === 'playing') {
            setPlaying(true);
        } else if (
            state === 'paused' ||
            state === 'ended'
        ) {
            setPlaying(false);
        }
    };

    const changeMedia = (type) => {
        setMediaType(type);

        if (type !== 'video') {
            setPlaying(false);
        }
    };

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={onClose}
        >
            <View style={styles.overlay}>
                <View style={styles.modal}>

                    {/* Header */}
                    <View style={styles.header}>
                        <Text style={styles.title}>
                            Exercise Details
                        </Text>

                        <TouchableOpacity onPress={onClose}>
                            <Ionicons
                                name="close-circle"
                                size={28}
                                color="#64748B"
                            />
                        </TouchableOpacity>
                    </View>

                    <ScrollView
                        showsVerticalScrollIndicator={false}
                    >

                        {/* Image / Video Tabs */}
                        <View style={styles.mediaTabs}>

                            <TouchableOpacity
                                style={[
                                    styles.tabButton,
                                    mediaType === 'image' && styles.activeTab,
                                ]}
                                onPress={() => changeMedia('image')}
                            >
                                <Ionicons
                                    name="image-outline"
                                    size={18}
                                    color={mediaType === 'image' ? '#FFFFFF' : '#64748B'}
                                />

                                <Text style={[
                                    styles.tabText,
                                    mediaType === 'image' && styles.activeTabText,
                                ]}>
                                    Image
                                </Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={[
                                    styles.tabButton,
                                    mediaType === 'video' && styles.activeTab,
                                ]}
                                onPress={() => changeMedia('video')}
                            >
                                <Ionicons
                                    name="videocam-outline"
                                    size={18}
                                    color={mediaType === 'video' ? '#FFFFFF' : '#64748B'}
                                />

                                <Text style={[
                                    styles.tabText,
                                    mediaType === 'video' && styles.activeTabText,
                                ]}>
                                    Video
                                </Text>
                            </TouchableOpacity>

                        </View>

                        {/* Image */}
                        {mediaType === 'image' && (
                            <Image
                                source={{ uri: imageUrl }}
                                style={styles.image}
                                resizeMode="cover"
                            />
                        )}

                        {/* YouTube Player */}
                        {mediaType === 'video' && (
                            <View style={styles.videoContainer}>

                                {videoId ? (
                                    <YoutubePlayer
                                        height={210}
                                        videoId={videoId}
                                        play={playing}
                                        mute={muted}
                                        playbackRate={speed}
                                        onChangeState={handleVideoStateChange}
                                        onError={(error) => {
                                            console.log('YouTube Player Error:', error);
                                        }}
                                        initialPlayerParams={{
                                            controls: true,
                                            modestbranding: true,
                                            rel: false,
                                        }}
                                    />
                                ) : (
                                    <View style={styles.errorContainer}>
                                        <Ionicons
                                            name="alert-circle-outline"
                                            size={35}
                                            color="#DC2626"
                                        />

                                        <Text style={styles.errorText}>
                                            Invalid YouTube video URL
                                        </Text>
                                    </View>
                                )}

                            </View>
                        )}

                        {/* Video Controls */}
                        {mediaType === 'video' && videoId && (
                            <View style={styles.videoControls}>

                                {/* Mute / Unmute */}
                                <TouchableOpacity
                                    style={styles.controlButton}
                                    onPress={() => setMuted(!muted)}
                                >
                                    <Ionicons
                                        name={muted ? 'volume-mute' : 'volume-high'}
                                        size={21}
                                        color="#172343"
                                    />

                                    <Text style={styles.controlText}>
                                        {muted ? 'Unmute' : 'Mute'}
                                    </Text>
                                </TouchableOpacity>

                                {/* Playback Speed */}
                                <View style={styles.speedSection}>
                                    <Text style={styles.speedLabel}>
                                        Playback Speed
                                    </Text>

                                    <View style={styles.speedOptions}>
                                        {speeds.map((item) => (
                                            <TouchableOpacity
                                                key={item}
                                                style={[
                                                    styles.speedButton,
                                                    speed === item && styles.activeSpeed,
                                                ]}
                                                onPress={() => setSpeed(item)}
                                            >
                                                <Text style={[
                                                    styles.speedText,
                                                    speed === item && styles.activeSpeedText,
                                                ]}>
                                                    {item}x
                                                </Text>
                                            </TouchableOpacity>
                                        ))}
                                    </View>
                                </View>

                            </View>
                        )}

                        {/* Exercise Information */}
                        <Text style={styles.exerciseName}>
                            {name}
                        </Text>

                        <Text style={styles.sectionTitle}>
                            Description
                        </Text>

                        <Text style={styles.description}>
                            {description}
                        </Text>

                    </ScrollView>

                    <TouchableOpacity
                        style={styles.closeButton}
                        onPress={onClose}
                    >
                        <Text style={styles.closeButtonText}>
                            Close
                        </Text>
                    </TouchableOpacity>

                </View>
            </View>
        </Modal>
    );
};

export default ExercisePreviewModal;

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(10,20,40,0.65)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    modal: {
        width: '100%',
        maxHeight: '85%',
        backgroundColor: '#FFFFFF',
        borderRadius: 22,
        padding: 18,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 17,
    },
    title: {
        fontSize: 19,
        fontWeight: '800',
        color: '#172343',
    },
    mediaTabs: {
        flexDirection: 'row',
        backgroundColor: '#F1F5F9',
        borderRadius: 12,
        padding: 4,
        marginBottom: 15,
    },
    tabButton: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 11,
        borderRadius: 9,
        gap: 7,
    },
    activeTab: {
        backgroundColor: '#246BFD',
    },
    tabText: {
        color: '#64748B',
        fontSize: 13,
        fontWeight: '700',
    },
    activeTabText: {
        color: '#FFFFFF',
    },
    image: {
        width: '100%',
        height: 210,
        borderRadius: 15,
        backgroundColor: '#EAF1FF',
    },
    videoContainer: {
        width: '100%',
        height: 210,
        backgroundColor: '#000000',
        borderRadius: 15,
        overflow: 'hidden',
        justifyContent: 'center',
    },
    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
    },
    errorText: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: '600',
    },
    videoControls: {
        backgroundColor: '#F8FAFC',
        borderRadius: 13,
        padding: 12,
        marginTop: 12,
    },
    controlButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        alignSelf: 'flex-start',
        paddingVertical: 7,
    },
    controlText: {
        color: '#172343',
        fontSize: 13,
        fontWeight: '700',
    },
    speedSection: {
        marginTop: 10,
    },
    speedLabel: {
        fontSize: 12,
        fontWeight: '700',
        color: '#64748B',
        marginBottom: 10,
    },
    speedOptions: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 7,
    },
    speedButton: {
        paddingVertical: 8,
        paddingHorizontal: 11,
        borderRadius: 8,
        backgroundColor: '#E2E8F0',
    },
    activeSpeed: {
        backgroundColor: '#246BFD',
    },
    speedText: {
        fontSize: 11,
        fontWeight: '700',
        color: '#475569',
    },
    activeSpeedText: {
        color: '#FFFFFF',
    },
    exerciseName: {
        fontSize: 21,
        fontWeight: '800',
        color: '#172343',
        marginTop: 17,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: '800',
        color: '#172343',
        marginTop: 18,
    },
    description: {
        fontSize: 13,
        lineHeight: 21,
        color: '#64708B',
        marginTop: 7,
    },
    closeButton: {
        backgroundColor: '#246BFD',
        padding: 14,
        borderRadius: 13,
        alignItems: 'center',
        marginTop: 18,
    },
    closeButtonText: {
        color: '#FFFFFF',
        fontWeight: '800',
        fontSize: 14,
    },
});
