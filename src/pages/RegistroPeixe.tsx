import React, { useState } from 'react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../services/firebase';
import { getAuth } from 'firebase/auth';
import styled from 'styled-components';

const Container = styled.div`
  // ...similar ao Perfil.tsx
`;

interface RegistroData {
  especie: string;
  quantidade: number;
  location: {
    latitude: number;
    longitude: number;
  };
  uid: string;
  createdAt: Date;
}

const RegistroPeixe: React.FC = () => {
  const [especie, setEspecie] = useState('');
  const [quantidade, setQuantidade] = useState(1);
  const [location, setLocation] = useState<{latitude: number, longitude: number} | null>(null);
  const auth = getAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!auth.currentUser) {
      alert('Usuário não autenticado');
      return;
    }

    try {
      // Pegar localização atual
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const registro: RegistroData = {
            especie,
            quantidade,
            location: {
              latitude: position.coords.latitude,
              longitude: position.coords.longitude
            },
            uid: auth.currentUser!.uid,
            createdAt: new Date()
          };

          // Salvar no Firestore
          await addDoc(collection(db, 'registros'), registro);
          alert('Registro salvo com sucesso!');
          
          // Limpar form
          setEspecie('');
          setQuantidade(1);
        },
        (err) => {
          alert('Erro ao obter localização: ' + err.message);
        }
      );
    } catch (error) {
      alert('Erro ao salvar registro: ' + (error as Error).message);
    }
  };

  return (
    <Container>
      <form onSubmit={handleSubmit}>
        <h2>Registrar Peixe</h2>
        
        <div>
          <label>Espécie</label>
          <input 
            value={especie}
            onChange={(e) => setEspecie(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Quantidade</label>
          <input
            type="number"
            value={quantidade}
            onChange={(e) => setQuantidade(Number(e.target.value))}
            min="1"
            required
          />
        </div>

        <button type="submit">Registrar</button>
      </form>
    </Container>
  );
};

export default RegistroPeixe;
