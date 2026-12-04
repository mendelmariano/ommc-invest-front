export interface UserDTO {
  id: string;
  uuid: string;
  name: string;
  whatsapp?: string;
  email: string;
  passwordHash?: string;
  profileId: number;
  createdAt: string;
  updatedAt: string;
}

export interface CategoryDTO {
  id: number;
  name: string;
  typeId: number;
  createdAt: string;
  updatedAt: string;
}

/** ID do tipo "Receita" no cadastro do backend (ajuste se necessário). */
export const MOVEMENT_TYPE_RECEITA_ID = 1;

/** ID do tipo "Despesa" no cadastro do backend (ajuste se necessário). */
export const MOVEMENT_TYPE_DESPESA_ID = 2;

/** ID do tipo "Patrimônio" nas categorias (ajuste se necessário). */
export const PATRIMONY_TYPE_ID = 4;

/** Patrimônio ativo no cadastro. */
export const PATRIMONY_STATUS_ATIVO = 1;

/** Patrimônio resgatado. */
export const PATRIMONY_STATUS_RESGATADO = 2;

export interface MovementDTO {
  id: string;
  name: string;
  description?: string;
  data: string;
  typeId: number;
  price: number;
  categoryId: number;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface PatrimonyDTO {
  id: number;
  name: string;
  description?: string;
  typeId: number;
  price: number;
  data: string;
  categoryId: number;
  userId: string;
  status: number;
  createdAt: string;
  updatedAt: string;
}

export interface MonthlyPatrimonyTotalDTO {
  year: number;
  month: number;
  total: number;
}

export interface ProfileDTO {
  id: number;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface TypeDTO {
  id: number;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface Page<T> {
  content: T[];
  pageable: {
    pageNumber: number;
    pageSize: number;
    sort: {
      sorted: boolean;
      empty: boolean;
      unsorted: boolean;
    };
    offset: number;
    paged: boolean;
    unpaged: boolean;
  };
  totalPages: number;
  totalElements: number;
  last: boolean;
  first: boolean;
  numberOfElements: number;
  size: number;
  number: number;
  sort: {
    sorted: boolean;
    empty: boolean;
    unsorted: boolean;
  };
  empty: boolean;
}

export interface ReceitaMensalDTO {
  mes?: string | number;
  quantidadeRegistros?: number;
  totalReceitas?: number | string;
}
