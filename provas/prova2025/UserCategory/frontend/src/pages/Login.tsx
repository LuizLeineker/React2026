import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { saveToken } from '../utils/auth';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErro('');
    setCarregando(true);

    try {
      const response = await api.post('/usuarios/login', { email, senha });
      const token = response.data.token || response.data;

      if (typeof token === 'string') {
        saveToken(token, email);
        navigate('/');
      } else {
        setErro('Token inválido recebido do servidor.');
      }
    } catch (err: any) {
      setErro('Credenciais inválidas ou erro ao conectar com a API.');
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div className="container" style={{ maxWidth: '420px', marginTop: '80px' }}>
      <header>
        <h2>Login - Sistema de Comentários</h2>
      </header>

      {erro && <p className="erro">{erro}</p>}

      <form onSubmit={handleLogin}>
        <div>
          <label htmlFor="email">E-mail</label>
          <input
            id="email"
            type="email"
            placeholder="seu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="senha">Senha</label>
          <input
            id="senha"
            type="password"
            placeholder="******"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
          />
        </div>

        <button type="submit" style={{ width: '100%' }} disabled={carregando}>
          {carregando ? 'Entrando...' : 'Entrar'}
        </button>
      </form>
    </div>
  );
};

export default Login;
