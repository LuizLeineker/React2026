import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { Item } from '../types/interfaces';
import ItemCard from '../components/ItemCard';
import { getUserEmail, removeToken } from '../utils/auth';

const Home: React.FC = () => {
  const [itens, setItens] = useState<Item[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const carregarItens = async () => {
      try {
        const response = await api.get<Item[]>('/itens');
        setItens(response.data);
      } catch (err) {
        setErro('Erro ao carregar a lista de itens.');
      } finally {
        setCarregando(false);
      }
    };

    carregarItens();
  }, []);

  const handleLogout = () => {
    removeToken();
    navigate('/login');
  };

  return (
    <div className="container">
      <header>
        <div>
          <h1>Itens Cadastrados</h1>
          <small style={{ color: '#64748b' }}>Logado como: {getUserEmail()}</small>
        </div>
        <button className="btn-secondary" onClick={handleLogout}>
          Sair
        </button>
      </header>

      {carregando && <p>Carregando itens...</p>}
      {erro && <p className="erro">{erro}</p>}

      {!carregando && !erro && itens.length === 0 && (
        <p>Nenhum item encontrado.</p>
      )}

      <div>
        {itens.map((item) => (
          <ItemCard key={item.itemId} item={item} />
        ))}
      </div>
    </div>
  );
};

export default Home;
