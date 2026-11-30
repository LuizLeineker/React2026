import React, { useState } from 'react';

interface ComentarioFormProps {
  onEnviar: (texto: string) => Promise<void>;
}

const ComentarioForm: React.FC<ComentarioFormProps> = ({ onEnviar }) => {
  const [texto, setTexto] = useState('');
  const [enviando, setEnviando] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!texto.trim()) return;

    setEnviando(true);
    try {
      await onEnviar(texto);
      setTexto('');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: '20px' }}>
      <label htmlFor="comentario-texto">
        <strong>Adicionar Comentário:</strong>
      </label>
      <textarea
        id="comentario-texto"
        rows={3}
        placeholder="Escreva seu comentário sobre este item..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        required
      />
      <button type="submit" disabled={enviando}>
        {enviando ? 'Enviando...' : 'Publicar Comentário'}
      </button>
    </form>
  );
};

export default ComentarioForm;
