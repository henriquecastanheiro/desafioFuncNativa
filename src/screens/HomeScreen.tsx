import React, { useState, useEffect } from 'react';
import { View } from 'react-native';
import { DadoCard } from '../components/DadoCard';
import { iniciarAcelerometro } from '../utils/acelerometro';
import * as Haptics from 'expo-haptics';

export const HomeScreen: React.FC = () => {
  const [valor, setValor] = useState(1);
  const [rolando, setRolando] = useState(false);

  // Configurar acelerômetro
  useEffect(() => {
    const subscription = iniciarAcelerometro(
      () => setRolando(true),
      () => setValor(Math.floor(Math.random() * 6) + 1),
      (valorFinal) => {
        setValor(valorFinal);
        setRolando(false);
      }
    );

    return () => subscription.remove();
  }, []);

  // Rolar manualmente ao tocar
  const rolarManual = () => {
    setRolando(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    const intervalo = setInterval(() => {
      setValor(Math.floor(Math.random() * 6) + 1);
    }, 100);

    setTimeout(() => {
      clearInterval(intervalo);
      setValor(Math.floor(Math.random() * 6) + 1);
      setRolando(false);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }, 1500);
  };

  return (
    <View style={{ flex: 1 }}>
      <DadoCard valor={valor} rolando={rolando} aoTocar={rolarManual} />
    </View>
  );
};