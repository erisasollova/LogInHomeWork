import { StyleSheet, Text, View, TextInput, TouchableOpacity, Platform, ActivityIndicator } from 'react-native';
import React, { useState, useEffect } from 'react';
import { signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup, signInWithCredential } from 'firebase/auth';
import { auth } from '../firebase';
import { router } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import * as Google from 'expo-auth-session/providers/google';
import { makeRedirectUri } from 'expo-auth-session';

WebBrowser.maybeCompleteAuthSession();

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [gLoading, setGLoading] = useState(false);

  const [request, response, promptAsync] = Google.useAuthRequest({
    expoClientId: '128221149957-fthmc3103p226jqpmviouh3ptklj46s0.apps.googleusercontent.com', 
    webClientId: '128221149957-fthmc3103p226jqpmviouh3ptklj46s0.apps.googleusercontent.com',  
    iosClientId: 'YOUR_IOS_CLIENT_ID.apps.googleusercontent.com', 
    androidClientId: 'YOUR_ANDROID_CLIENT_ID.apps.googleusercontent.com', 
    scopes: ['profile', 'email'],
    redirectUri: makeRedirectUri({ useProxy: true }), 
  });




  useEffect(() => {
    const handleGoogleResponse = async () => {
      if (response?.type === 'success') {
        try {
          setGLoading(true);
          const idToken = response.authentication?.idToken;
          if (!idToken) throw new Error('Google sign-in failed (missing idToken).');
          const credential = GoogleAuthProvider.credential(idToken);
          await signInWithCredential(auth, credential);
          router.push('/home');
        } catch (e) {
          setError(e.message || 'Google sign-in failed');
        } finally {
          setGLoading(false);
        }
      }
    };
    handleGoogleResponse();
  }, [response]);

  const handleLogin = async () => {
    if (email === '' || password === '') {
      setError('Both fields are required');
      return;
    }
    try {
      setLoading(true);
      await signInWithEmailAndPassword(auth, email, password);
      router.push('/home');
    } catch (error) {
      setError('Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setGLoading(true);
      if (Platform.OS === 'web') {
        const provider = new GoogleAuthProvider();
        await signInWithPopup(auth, provider);
        router.push('/home');
      } else {
        await promptAsync();
      }
    } catch (e) {
      if (e.code === 'auth/unauthorized-domain') {
        setError(
          '❌ Unauthorized domain. Add the domain to your Firebase console authorized domains.'
        );
      } else {
        setError(e.message || 'Google sign-in failed');
      }
    } finally {
      setGLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Log In</Text>

      <TextInput
        placeholder='Email'
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />
      <TextInput
        placeholder='Password'
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <TouchableOpacity style={styles.btn} onPress={handleLogin}>
        <Text style={styles.btnText}>{loading ? 'Logging in...' : 'Login'}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.btn, styles.googleBtn]} onPress={handleGoogleLogin}>
        {gLoading ? <ActivityIndicator /> : <Text style={styles.googleText}>Continue with Google</Text>}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push('/register')}>
        <Text style={styles.link}>Don’t have an account? Sign Up</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  title: { fontSize: 26, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12, marginVertical: 6 },
  btn: { backgroundColor: '#007AFF', padding: 14, borderRadius: 8, marginTop: 10 },
  btnText: { color: '#fff', textAlign: 'center', fontWeight: '600' },
  googleBtn: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#ddd' },
  googleText: { textAlign: 'center', color: '#000' },
  link: { textAlign: 'center', marginTop: 10, color: '#007AFF' },
  error: { textAlign: 'center', color: 'red', marginTop: 10 }
});
