import { Accelerometer } from 'expo-sensors';
import * as Haptics from 'expo-haptics';

const SENSIBILIDADE_INICIO = 2.0;
const SENSIBILIDADE_PARADA = 1.2;
const TEMPO_MIN_ROLAGEM = 1500;

export const iniciarAcelerometro = (
  aoIniciar: () => void,
  atualizarValor: () => void,
  aoParar: (valorFinal: number) => void
) => {
  let estaRolando = false;
  let tempoInicio = 0;
  let ultimaAtualizacao = 0;

  Accelerometer.setUpdateInterval(100);

  const subscription = Accelerometer.addListener((data) => {
    const { x, y, z } = data;
    const forca = Math.sqrt(x * x + y * y + z * z);
    const agora = Date.now();

    if (forca > SENSIBILIDADE_INICIO && !estaRolando) {
      estaRolando = true;
      tempoInicio = agora;
      aoIniciar();
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }

    if (estaRolando) {
      if (agora - ultimaAtualizacao > 100) {
        atualizarValor();
        ultimaAtualizacao = agora;
      }

      const tempoRolando = agora - tempoInicio;
      if (forca < SENSIBILIDADE_PARADA && tempoRolando > TEMPO_MIN_ROLAGEM) {
        const resultado = Math.floor(Math.random() * 6) + 1;
        estaRolando = false;
        aoParar(resultado);
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
    }
  });

  return subscription;
};
