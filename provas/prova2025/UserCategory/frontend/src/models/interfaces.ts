export interface Usuario {
  usuarioId: number;
  email: string;
  criadoEm?: string;
}

export interface Categoria {
  categoriaId: number;
  nome: string;
  criadoEm?: string;
}

export interface Item {
  itemId: number;
  nome: string;
  descricao?: string;
  categoriaId: number;
  categoria?: Categoria;
  criadoEm?: string;
}

export interface Comentario {
  comentarioId: number;
  texto: string;
  itemId: number;
  usuarioId?: number;
  usuario?: Usuario;
  autorEmail?: string;
  data: string;
}

export interface LoginResponse {
  token: string;
  usuario?: Usuario;
}
