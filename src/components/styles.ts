import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0f172a',
    padding: 20,
  },
  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
  },
  instrucao: {
    fontSize: 18,
    color: '#94a3b8',
    marginBottom: 30,
  },
  dado: {
    width: 200,
    height: 200,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    elevation: 10,
  },
  dadoRolando: {
    backgroundColor: '#f59e0b',
  },
  grade: {
    flex: 1,
    justifyContent: 'space-around',
  },
  linha: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  ponto: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#1e293b',
  },
  resultado: {
    marginTop: 30,
    backgroundColor: '#10b981',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 15,
  },
  resultadoTexto: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 'bold',
  },
});
