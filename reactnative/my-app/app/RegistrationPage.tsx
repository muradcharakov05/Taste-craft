import React, { useState, useRef } from 'react';
import { View, Text, TextInput, Button, StyleSheet, SafeAreaView, Alert, Animated, ScrollView } from 'react-native';


export default function AuthScreen() {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const shakeAnim = useRef(new Animated.Value(0)).current;

  const triggerShake = () => {
    Animated.sequence([
      Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 0, duration: 50, useNativeDriver: true }),
    ]).start();
  };

  const handleSubmit = async () => {
    if (!login || !password) { 
      Alert.alert('Ошибка', 'Логин, пароль и имя обязательны');
      triggerShake();
      return;
    }

    setIsLoading(true);
    
    try {
      // Замените localhost на IP вашего компьютера в локальной сети!
      const response = await fetch('http://192.168.0.21:8000/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ login, password, username }),
      });

      const result = await response.json();
      
      if (result.status === "success") {
        Alert.alert('Успех', result.message);
      } else {
        Alert.alert('Ошибка', result.message);
        triggerShake();
      }
    } catch (error) {
      Alert.alert('Ошибка сети', 'Не удалось подключиться к серверу');
      triggerShake();
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
      <Animated.View 
        style={[
          styles.content, 
          { transform: [{ translateX: shakeAnim }] }
        ]}
      >
        <Text style={styles.title}>ProjectX</Text>
        <View
          style={{
            borderBottomColor: 'white',
            borderBottomWidth: StyleSheet.hairlineWidth,
            width: 200,
            alignSelf: 'center',
          }}
        />
        <Text style={styles.subtitle}>Ваш кулинарный справочник</Text>
        
        <View style={styles.form}>
          <Text style={styles.subtitle2}>Регистрация</Text>
          <TextInput
            style={styles.input}
            placeholder="Введите логин"
            placeholderTextColor="#999"
            value={login}
            onChangeText={setLogin}
            autoCapitalize="none"
          />
          
          <TextInput
            style={styles.input}
            placeholder="Введите имя"
            placeholderTextColor="#999"
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
          />

          <TextInput
            style={styles.input}
            placeholder="Введите пароль"
            placeholderTextColor="#999"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
          
          <Button
            title={isLoading ? "Загрузка..." : "Войти"}
            onPress={handleSubmit}
            disabled={isLoading}
            color="#FFD700"
          />
           
        </View>
      </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#272121',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 50,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
    color: '#FFFFFF',
    fontStyle: 'italic',
  },
  subtitle2: {
    fontSize: 20,
    textAlign: 'center',
    marginBottom: 10,
    color: '#FFFFFF',
  },
  form: {
    backgroundColor: '#272121',
    padding: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    color: '#FFFFFF',
  },
  input: {
    borderWidth: 1,
    borderColor: '#FFD700',
    borderRadius: 5,
    padding: 10,
    marginTop:5,
    marginBottom: 15,
    fontSize: 16,
    color: '#FFFFFF',
  },
  register:{
    marginTop:20,
    color:"#5d76cb",
    textAlign: 'center',
    },
});