import React, { useState } from 'react';
import {
  Dimensions,
  Image,
  Modal,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { width, height } = Dimensions.get('window');
const ACCENT = '#7C7CFF'; // subtle modern accent

export default function App() {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#0e0e11" />

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Text style={styles.header}>PROFILE</Text>

        {/* Avatar */}
        <TouchableOpacity
          style={styles.avatarWrapper}
          activeOpacity={0.85}
          onPress={() => setModalVisible(true)}
        >
          <View style={styles.avatarGlow} />
          <Image
            source={{ uri: 'https://i.ibb.co/bj20VpSP/profile.jpg' }}
            style={styles.avatar}
          />
          <Text style={styles.tapText}>Tap to view</Text>
        </TouchableOpacity>

        {/* Info Card */}
        <View style={styles.card}>
          <Text style={styles.name}>KENDRICK RAY E. FONTANILLA</Text>
          <Text style={styles.role}>BSIT · THIRD YEAR · IT3R13</Text>

          <View style={styles.divider} />

          <Text style={styles.bio}>
            I tend to do things right when I least want to, and somehow that’s
            when I work best. I enjoy creating, pushing through, and finishing
            what I start.
          </Text>
        </View>

        {/* Footer */}
        <Text style={styles.footer}>© 2024 · ALL RIGHTS RESERVED</Text>

        {/* Fullscreen Image Modal */}
        <Modal
          animationType="fade"
          transparent
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.modalBackdrop}>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.closeText}>✕</Text>
            </TouchableOpacity>

            <Image
              source={{ uri: 'https://i.ibb.co/bj20VpSP/profile.jpg' }}
              style={styles.fullImage}
              resizeMode="contain"
            />
          </View>
        </Modal>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#0e0e11',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 40,
  },

  header: {
    fontSize: 13,
    letterSpacing: 4,
    color: '#6f6f7a',
    marginBottom: 35,
  },

  avatarWrapper: {
    alignItems: 'center',
    marginBottom: 30,
  },

  avatarGlow: {
    position: 'absolute',
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: ACCENT,
    opacity: 0.15,
  },

  avatar: {
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 3,
    borderColor: '#1f1f2a',
    backgroundColor: '#111',
  },

  tapText: {
    marginTop: 12,
    fontSize: 12,
    color: '#7a7a88',
  },

  card: {
    width: '100%',
    backgroundColor: '#15151c',
    borderRadius: 20,
    padding: 26,
    borderWidth: 1,
    borderColor: '#1f1f2a',
    shadowColor: '#000',
    shadowOpacity: 0.35,
    shadowRadius: 15,
    elevation: 10,
  },

  name: {
    fontSize: 22,
    fontWeight: '700',
    color: '#ffffff',
    textAlign: 'center',
  },

  role: {
    marginTop: 6,
    fontSize: 12,
    color: '#9a9ab0',
    textAlign: 'center',
    letterSpacing: 1,
  },

  divider: {
    height: 1,
    backgroundColor: '#262636',
    marginVertical: 22,
  },

  bio: {
    fontSize: 14,
    color: '#cfcfe1',
    textAlign: 'center',
    lineHeight: 23,
  },

  footer: {
    marginTop: 35,
    fontSize: 11,
    color: '#5f5f72',
  },

  /* Modal */
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.97)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  closeButton: {
    position: 'absolute',
    top: 50,
    right: 30,
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },

  closeText: {
    fontSize: 20,
    color: '#fff',
    fontWeight: '600',
  },

  fullImage: {
    width,
    height: height * 0.85,
  },
});
