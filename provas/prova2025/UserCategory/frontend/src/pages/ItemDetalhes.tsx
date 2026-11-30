import React, { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { Item, Comentario } from '../types/interfaces';
import ComentarioList from '../components/ComentarioList';
import ComentarioForm from '../components/ComentarioForm';

const ItemDetalhes: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [item, setItem] = useState<Item | null>(null);
  const [comentarios, setComentarios] = useState<Comentario[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  const carregarDados = useCallback(async () => {
    if (!id) return;
    try {
      const [itemRes, comentariosRes] = await Promise.all([
        api.get<Item>(`/itens/${id}`),
        api.get<Comentario[]>(`/comentarios/item/${id}`),
      ]);
      setItem(itemRes.data);
      setComentarios(comentariosRes.data);
    } catch (err) {
      setErro('Erro ao carregar detalhes do item ou comentários.');
    } finally {
      setCarregando(false);
    }
  }, [id]);

  useEffect(() => {
    carregarDados();
  }, [carregarDados]);

  const handleCriarComentario = async (texto: string) => {
    if (!id) return;
    try {
      await api.post('/comentarios', {
        texto,
        itemId: Number(id),
      });
      await carregarDados();
    } catch (err) {
      alert('Erro ao publicar comentário.');
    }
  };

  const handleExcluirComentario = async (comentarioId: number) => {
    try {
      await api.delete(`/comentarios/${comentarioId}`);
      setComentarios((prev) =>
        prev.filter((c) => c.comentarioId !== comentarioId)
      );
    } catch (err) {
      alert('Erro ao excluir comentário.');
    }
  };

  if (carregando) {
    return <div className="container"><p>Carregando detalhes...</p></div>;
  }

  return (
    <div className="container">
      <header>
        <h2>Detalhes do Item</h2>
        <button className="btn-secondary" onClick={() => navigate('/')}>
          Voltar
        </button>
      </header>

      {erro && <p className="erro">{erro}</p>}

      {item && (
        <div style={{ marginBottom: '24px' }}>
          <h3>{item.nome}</h3>
          {item.descricao && <p style={{ margin: '8px 0' }}>{item.descricao}</p>}
          <span className="badge">
            {item.categoria?.nome || `Categoria #${item.categoriaId}`}
          </span>
        </div>
      )}

      <hr style={{ border: '0', borderTop: '1px solid #e2e8f0', margin: '20px 0' }} />

      <h3>Comentários ({comentarios.length})</h3>
      <ComentarioList
        comentarios={comentarios}
        onExcluir={handleExcluirComentario}
      />

      <ComentarioForm onEnviar={handleCriarComentario} />
    </div>
  );
};

export default ItemDetalhes;
