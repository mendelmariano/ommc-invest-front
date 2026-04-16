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

export interface MovementDTO {
  id: string;
  userId: string;
  categoryId: number;
  typeId: number;
  description: string;
  amount: number;
  date: string;
  createdAt: string;
  updatedAt: string;
}

export interface PatrimonyDTO {
  id: number;
  userId: string;
  name: string;
  value: number;
  createdAt: string;
  updatedAt: string;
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
