import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from './styles';

interface Props {
  valor: number;
  rolando: boolean;
  aoTocar: () => void;
}

export const DadoCard: React.FC<Props> = ({ valor, rolando, aoTocar }) => {
  
  const desenharPontos = () => {
    const pontos: { [key: number]: number[][] } = {
      1: [[1, 1]],
      2: [[0, 0], [2, 2]],
      3: [[0, 0], [1, 1], [2, 2]],
      4: [[0, 0], [0, 2], [2, 0], [2, 2]],
      5: [[0, 0], [0, 2], [1, 1], [2, 0], [2, 2]],
      6: [[0, 0], [0, 1], [0, 2], [2, 0], [2, 1], [2, 2]],
    };

    const posicoes = pontos[valor] || [];

    return (
      <View style={styles.grade}>
        {[0, 1, 2].map((linha) => (
          <View key={linha} style={styles.linha}>
            {[0, 1, 2].map((coluna) => {
              const mostrar = posicoes.some(([l, c]) => l === linha && c === coluna);
              return (
                <View
                  key={`${linha}-${coluna}`}
                  style={[styles.ponto, { opacity: mostrar ? 1 : 0 }]}
                />
              );
            })}
          </View>
        ))}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>🎲 Dado Virtual</Text>
      
      <Text style={styles.instrucao}>
        {rolando ? '🎲 Rolando...' : '🤳 Chacoalhe o celular!'}
      </Text>

      <TouchableOpacity onPress={aoTocar} disabled={rolando}>
        <View style={[styles.dado, rolando && styles.dadoRolando]}>
          {desenharPontos()}
        </View>
      </TouchableOpacity>

      {!rolando && (
        <View style={styles.resultado}>
          <Text style={styles.resultadoTexto}>Resultado: {valor}</Text>
        </View>
      )}
    </View>
  );
};