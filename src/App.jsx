import React, { useState } from 'react';
import { PainelContador } from './components/PainelContador';
import { PainelMensagem } from './components/PainelMensagem';

export function App() {
  const [contador, setContador] = useState(0);
  const [mensagem, setMensagem] = useState('');
  const [incremento, setIncremento] = useState(1);

  const handleAumentar = () => setContador((prev) => prev + incremento);

  //const handleDobrar = () => setContador(contador * 2);
  const handleDobrar = () => setContador((prev) => prev * 2);
  const diminuir = () => setContador(contador - 1);
  const diminuirSeguro = () => contador > 0 && setContador(contador - 1);
  const zerar = () => setContador(0);

  const handleInceremento = (e) => {
    const valor = parseInt(e.target.value); // '2' => 2
    if (!isNaN(valor) || e.target.value.trim() === '') {
      setIncremento(1);
    } else {
      setIncremento(valor);
    }
  };

  const handleAlterarMensagem = (e) => setMensagem(e.target.value);

  const handleInverterTexto = () =>
    setMensagem((prev) => prev.split('').reverse().join(''));

  //Lógica da mensagem
  const handleInverterLoop = () => {
    setMensagem((prev) => {
      let resultado = '';
      for (let i = prev.length - 1; i >= 0; i--) {
        resultado += prev[i];
      }
      return resultado;
    });
  };

  return (
    <div>
      <h1>Desafio useState</h1>
      <PainelContador
        contador={contador}
        onDobrar={handleDobrar}
        onAumentar={handleAumentar}
        onDiminuir={diminuir}
        onDiminuirSeguro={diminuirSeguro}
        onZerar={zerar}
        onAlterarIncremento={handleInceremento}
      />
      <PainelMensagem
        mensagem={mensagem}
        onAlterarMensagem={handleAlterarMensagem}
        onInverterTexto={handleInverterTexto}
        onInverterLoop={handleInverterLoop}
      />
    </div>
  );
}
