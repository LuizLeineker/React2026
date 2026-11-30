import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Item } from '../types/interfaces';

interface ItemCardProps {
  item: Item;
}

const ItemCard: React.FC<ItemCardProps> = ({ item }) => {
  const navigate = useNavigate();

  return (
    <div className="card">
      <div>
        <h3>{item.nome}</h3>
        {item.descricao && <p style={{ margin: '4px 0', color: '#475569' }}>{item.descricao}</p>}
        <span className="badge">
          {item.categoria?.nome || `Categoria #${item.categoriaId}`}
        </span>
      </div>
      <button onClick={() => navigate(`/itens/${item.itemId}`)}>
        Ver Detalhes
      </button>
    </div>
  );
};

export default ItemCard;
