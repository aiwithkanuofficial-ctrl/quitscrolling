export interface SocialApp {
  id: string;
  name: string;
  ios: string;
  android: string;
  color: string;
  icon: string;
}

export const SOCIAL_APPS: SocialApp[] = [
  { id: 'instagram', name: 'Instagram', ios: 'com.burbn.instagram', android: 'com.instagram.android', color: '#E1306C', icon: 'logo-instagram' },
  { id: 'tiktok', name: 'TikTok', ios: 'com.zhiliaoapp.musically', android: 'com.zhiliaoapp.musically', color: '#010101', icon: 'musical-notes' },
  { id: 'twitter', name: 'Twitter / X', ios: 'com.atebits.Tweetie2', android: 'com.twitter.android', color: '#1DA1F2', icon: 'logo-twitter' },
  { id: 'youtube', name: 'YouTube', ios: 'com.google.ios.youtube', android: 'com.google.android.youtube', color: '#FF0000', icon: 'logo-youtube' },
  { id: 'facebook', name: 'Facebook', ios: 'com.facebook.Facebook', android: 'com.facebook.katana', color: '#1877F2', icon: 'logo-facebook' },
  { id: 'snapchat', name: 'Snapchat', ios: 'com.toyopagroup.picaboo', android: 'com.snapchat.android', color: '#FFFC00', icon: 'camera' },
  { id: 'reddit', name: 'Reddit', ios: 'com.reddit.Reddit', android: 'com.reddit.frontpage', color: '#FF4500', icon: 'logo-reddit' },
  { id: 'pinterest', name: 'Pinterest', ios: 'pinterest', android: 'com.pinterest', color: '#E60023', icon: 'pin' },
  { id: 'linkedin', name: 'LinkedIn', ios: 'com.linkedin.LinkedIn', android: 'com.linkedin.android', color: '#0A66C2', icon: 'logo-linkedin' },
  { id: 'bereal', name: 'BeReal', ios: 'AlexisBarreyat.BeReal', android: 'com.bereal.ft', color: '#222222', icon: 'camera-reverse' },
];
