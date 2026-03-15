import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions, Easing } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuthStore } from '@/stores/authStore';

const { width, height } = Dimensions.get('window');

export default function SplashIndex() {
  const router = useRouter();
  const session = useAuthStore((s) => s.session);
  const profile = useAuthStore((s) => s.profile);

  const logoOpacity = useRef(new Animated.Value(0)).current;
  const logoScale = useRef(new Animated.Value(0.94)).current;
  const backgroundOpacity = useRef(new Animated.Value(0)).current;
  const drift = useRef(new Animated.Value(0)).current;
  const breathe = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(backgroundOpacity, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.timing(logoOpacity, {
        toValue: 1,
        duration: 900,
        delay: 250,
        useNativeDriver: true,
      }),
      Animated.spring(logoScale, {
        toValue: 1,
        tension: 48,
        friction: 9,
        delay: 250,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(drift, {
          toValue: 1,
          duration: 9000,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(drift, {
          toValue: 0,
          duration: 9000,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ]),
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(breathe, {
          toValue: 1,
          duration: 4200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(breathe, {
          toValue: 0,
          duration: 4200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ]),
    ).start();

    const timer = setTimeout(() => {
      if (session && profile?.role === 'merchant') {
        router.replace('/(merchant)/(dashboard)');
      } else {
        router.replace('/(consumer)/(home)');
      }
    }, 3800);

    return () => clearTimeout(timer);
  }, [session, profile]);

  const glowTranslateX = drift.interpolate({
    inputRange: [0, 1],
    outputRange: [-width * 0.025, width * 0.018],
  });
  const glowTranslateY = drift.interpolate({
    inputRange: [0, 1],
    outputRange: [-height * 0.015, height * 0.012],
  });
  const purpleScale = breathe.interpolate({
    inputRange: [0, 1],
    outputRange: [0.97, 1.03],
  });
  const blueScale = breathe.interpolate({
    inputRange: [0, 1],
    outputRange: [0.98, 1.025],
  });
  const topWashOpacity = breathe.interpolate({
    inputRange: [0, 1],
    outputRange: [0.72, 0.84],
  });
  const centerGlowOpacity = breathe.interpolate({
    inputRange: [0, 1],
    outputRange: [0.82, 0.94],
  });

  return (
    <View style={styles.container}>
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: backgroundOpacity }]}>
        <LinearGradient
          colors={['#FFFEFF', '#F7F0FD', '#F6FAFF']}
          locations={[0, 0.52, 1]}
          start={{ x: 0.08, y: 0.02 }}
          end={{ x: 0.92, y: 0.98 }}
          style={StyleSheet.absoluteFill}
        />
        <Animated.View
          style={[
            styles.topWash,
            {
              opacity: topWashOpacity,
              transform: [{ translateX: glowTranslateX }, { translateY: glowTranslateY }, { scale: purpleScale }],
            },
          ]}
        />
        <Animated.View
          style={[
            styles.purpleGlow,
            {
              opacity: centerGlowOpacity,
              transform: [
                { translateX: glowTranslateX },
                { translateY: glowTranslateY },
                { scaleX: purpleScale.interpolate({ inputRange: [0.97, 1.03], outputRange: [0.99, 1.02] }) },
                { scaleY: purpleScale.interpolate({ inputRange: [0.97, 1.03], outputRange: [0.98, 1.04] }) },
              ],
            },
          ]}
        />
        <Animated.View
          style={[
            styles.blueGlow,
            {
              transform: [
                {
                  translateX: glowTranslateX.interpolate({
                    inputRange: [-width * 0.025, width * 0.018],
                    outputRange: [-10, 10],
                  }),
                },
                {
                  translateY: glowTranslateY.interpolate({
                    inputRange: [-height * 0.015, height * 0.012],
                    outputRange: [8, -8],
                  }),
                },
                { scale: blueScale },
              ],
            },
          ]}
        />
        <Animated.View
          style={[
            styles.centerHaze,
            {
              opacity: centerGlowOpacity.interpolate({ inputRange: [0.82, 0.94], outputRange: [0.18, 0.24] }),
            },
          ]}
        />
      </Animated.View>
      <Animated.Text
        style={[
          styles.logo,
          {
            opacity: logoOpacity,
            transform: [{ scale: logoScale }],
          },
        ]}
      >
        termyno
      </Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    backgroundColor: '#FBFAFE',
  },
  topWash: {
    position: 'absolute',
    width: width * 1.18,
    height: height * 0.46,
    borderRadius: 999,
    top: height * 0.02,
    left: -width * 0.06,
    backgroundColor: '#E7D6F7',
    shadowColor: '#E7D6F7',
    shadowOpacity: 0.3,
    shadowRadius: 90,
    shadowOffset: { width: 0, height: 0 },
  },
  purpleGlow: {
    position: 'absolute',
    width: width * 0.96,
    height: height * 0.52,
    borderRadius: 999,
    top: height * 0.16,
    left: width * 0.12,
    backgroundColor: '#8A18F3',
    shadowColor: '#8A18F3',
    shadowOpacity: 0.44,
    shadowRadius: 120,
    shadowOffset: { width: 0, height: 12 },
  },
  blueGlow: {
    position: 'absolute',
    width: width * 1.02,
    height: height * 0.42,
    borderRadius: 999,
    left: -width * 0.1,
    bottom: height * 0.06,
    backgroundColor: '#79C3F3',
    opacity: 0.72,
    shadowColor: '#79C3F3',
    shadowOpacity: 0.34,
    shadowRadius: 120,
    shadowOffset: { width: 0, height: 20 },
  },
  centerHaze: {
    position: 'absolute',
    width: width * 0.7,
    height: height * 0.28,
    borderRadius: 999,
    top: height * 0.22,
    left: width * 0.25,
    backgroundColor: '#FFFFFF',
  },
  logo: {
    position: 'absolute',
    top: height * 0.47,
    fontSize: 42,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: -1,
  },
});
