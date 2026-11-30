import React from 'react';
import { Comentario } from '../types/interfaces';

interface ComentarioListProps {
  comentarios: Comentario[];
  onExcluir: (comentarioId: number) => void;
}

const ComentarioList: React.FC<ComentarioListProps> = ({ comentarios, onExcluir }) => {
  const formatarData = (dataIso: string) => {
    if (!dataIso) return '';
    return new Date(dataIso).toLocaleString('pt-BR');
  };

  if (comentarios.length === 0) {
    return <p style={{ color: '#64748b', margin: '12px 0' }}>Nenhum comentário cadastrado para este item.</p>;
  }

  return (
    <div>
      {comentarios.map((comentario) => {
        const autor =
          comentario.usuario?.email ||
          comentario.autorEmail ||
          'Usuário autenticado';

        return (
          <div key={comentario.comentarioId} className="comentario-box">
            <div>
              <div className="comentario-meta">
                <strong>{autor}</strong> • {formatarData(comentario.data)}
              </div>
              <p>{comentario.texto}</p>
            </div>
            <button
              className="btn-danger"
              onClick={() => onExcluir(comentario.comentarioId)}
            >
              Excluir
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default ComentarioList;
