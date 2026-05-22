import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import * as Haptics from 'expo-haptics';
import React, { useState } from 'react';
import { Share, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { colors, radius, spacing } from '@/constants/theme';

interface InviteCardProps {
  code: string;
  challengeTitle?: string;
}

export function InviteCard({ code, challengeTitle }: InviteCardProps) {
  const [copied, setCopied] = useState(false);
  const url = `qs.app/c/${code}`;

  const handleCopy = async () => {
    await Clipboard.setStringAsync(url);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    const message = challengeTitle
      ? `Join my QuitScroll challenge "${challengeTitle}"! ${url}`
      : `Join my QuitScroll challenge! ${url}`;
    await Share.share({ message, url });
  };

  return (
    <View style={styles.card}>
      <View style={styles.linkRow}>
        <Text style={styles.link} numberOfLines={1}>{url}</Text>
        <View style={styles.actions}>
          <TouchableOpacity onPress={handleCopy} style={[styles.iconBtn, copied && styles.iconBtnActive]}>
            <Ionicons name={copied ? 'checkmark' : 'copy-outline'} size={16} color={copied ? '#080810' : colors.lime} />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleShare} style={styles.iconBtn}>
            <Ionicons name="share-outline" size={16} color={colors.lime} />
          </TouchableOpacity>
        </View>
      </View>
      {copied && (
        <Text style={styles.toast}>Copied to clipboard!</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.cardSm,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    padding: spacing.md,
  },
  linkRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md },
  link: {
    fontFamily: 'SpaceMono-Regular',
    fontSize: 11,
    color: colors.textMuted,
    flex: 1,
  },
  actions: { flexDirection: 'row', gap: spacing.sm },
  iconBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: colors.limeTint,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.limeBorder,
  },
  iconBtnActive: { backgroundColor: colors.lime },
  toast: {
    fontFamily: 'SpaceGrotesk-Medium',
    fontSize: 10,
    color: colors.lime,
    marginTop: spacing.sm,
    letterSpacing: 0.5,
  },
});
