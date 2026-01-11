import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';

export default function WelcomeScreen() {
  // 🔍 Détection du thème système
  const colorScheme = useColorScheme(); // 'light' | 'dark' | null

  // 🧠 Politique : null = sombre par défaut
  const effectiveIsLight = colorScheme === 'light';

  // 🎨 Palette imposée
  const palette = effectiveIsLight
    ? {
        background: '#EDEFEE',
        text: '#000000',
        accent: '#852626',
      }
    : {
        background: '#333333',
        text: '#EDEFEE',
        accent: '#852626',
      };

  return (
    <ScrollView
      style={[
        styles.container,
        { backgroundColor: palette.background },
      ]}
    >
      {/* ===== Header ===== */}
      <View
        style={[
          styles.headerWrapper,
          { backgroundColor: palette.accent },
        ]}
      >
        <Image
          source={require('./../assets/logo.png')}
          style={styles.logo}
        />

        <Text
          style={[
            styles.headerText,
            { color: palette.text },
          ]}
        >
          My BistroRania
        </Text>
      </View>

      {/* ===== Description ===== */}
      <Text
        style={[
          styles.regularText,
          { color: palette.text },
        ]}
      >
        My BistroRANIA est une application de démonstration permettant
        d’explorer l’adaptation automatique du thème clair/sombre
        dans React Native.
      </Text>

      {/* ===== Debug visuel ===== */}
      <Text
        style={[
          styles.debugText,
          { color: palette.text },
        ]}
      >
        colorScheme détecté : {String(colorScheme)}
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  headerWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    marginBottom: 20,
  },

  logo: {
    width: 60,
    height: 60,
    marginRight: 12,
    borderRadius: 12,
    backgroundColor: '#161212',
  },

  headerText: {
    fontSize: 30,
    fontWeight: 'bold',
  },

  regularText: {
    fontSize: 20,
    paddingHorizontal: 20,
    marginVertical: 12,
    textAlign: 'center',
  },

  debugText: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: 10,
    opacity: 0.7,
  },
});
