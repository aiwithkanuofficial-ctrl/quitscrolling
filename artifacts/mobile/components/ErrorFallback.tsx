import { Feather } from '@expo/vector-icons';
import { reloadAppAsync } from 'expo';
import React, { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, radius, spacing } from '@/constants/theme';

export type ErrorFallbackProps = {
  error: Error;
  resetError: () => void;
};

export function ErrorFallback({ error, resetError }: ErrorFallbackProps) {
  const insets = useSafeAreaInsets();
  const [modalVisible, setModalVisible] = useState(false);

  const handleRestart = async () => {
    try {
      await reloadAppAsync();
    } catch {
      resetError();
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + spacing.lg, paddingBottom: insets.bottom + spacing.lg }]}>
      {__DEV__ && (
        <Pressable
          onPress={() => setModalVisible(true)}
          style={[styles.topButton, { top: insets.top + spacing.lg }]}
        >
          <Feather name="alert-circle" size={20} color={colors.lime} />
        </Pressable>
      )}

      <View style={styles.content}>
        <View style={styles.iconCircle}>
          <Feather name="alert-triangle" size={32} color={colors.lime} />
        </View>
        <Text style={styles.title}>Something went wrong</Text>
        <Text style={styles.message}>Please reload the app to continue.</Text>
        <Pressable onPress={handleRestart} style={styles.button}>
          <Text style={styles.buttonText}>Try again</Text>
        </Pressable>
      </View>

      {__DEV__ && (
        <Modal visible={modalVisible} animationType="slide" transparent onRequestClose={() => setModalVisible(false)}>
          <View style={styles.modalOverlay}>
            <View style={[styles.modalContainer, { paddingBottom: insets.bottom }]}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Error Details</Text>
                <Pressable onPress={() => setModalVisible(false)} style={styles.closeBtn}>
                  <Feather name="x" size={22} color={colors.textPrimary} />
                </Pressable>
              </View>
              <ScrollView contentContainerStyle={styles.modalScroll}>
                <View style={styles.codeBlock}>
                  <Text style={styles.codeText} selectable>
                    {error.message}
                    {error.stack ? `\n\n${error.stack}` : ''}
                  </Text>
                </View>
              </ScrollView>
            </View>
          </View>
        </Modal>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  topButton: {
    position: 'absolute',
    right: spacing.lg,
    width: 44,
    height: 44,
    borderRadius: radius.cardSm,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  content: { alignItems: 'center', gap: spacing.lg, maxWidth: 320 },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.limeTint,
    borderWidth: 1.5,
    borderColor: colors.limeBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 20,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  message: {
    fontFamily: 'SpaceGrotesk-Regular',
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  button: {
    backgroundColor: colors.lime,
    borderRadius: radius.btn,
    paddingVertical: 14,
    paddingHorizontal: 32,
    minWidth: 160,
  },
  buttonText: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 14,
    color: '#080810',
    textAlign: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.card,
    borderTopRightRadius: radius.card,
    borderTopWidth: 1,
    borderColor: colors.cardBorder,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  modalTitle: {
    fontFamily: 'SpaceGrotesk-SemiBold',
    fontSize: 15,
    color: colors.textPrimary,
  },
  closeBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  modalScroll: { padding: spacing.lg },
  codeBlock: {
    backgroundColor: colors.card,
    borderRadius: radius.cardSm,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    padding: spacing.md,
  },
  codeText: {
    fontFamily: 'SpaceMono-Regular',
    fontSize: 11,
    color: colors.textSecondary,
    lineHeight: 18,
  },
});
