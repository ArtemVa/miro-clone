import type { User, UserList, UserListQuery } from '@repo/contracts';
import type { UserRow, UsersRepository } from './users.repository';

// С базой сервис работает только через репозиторий. Наружу отдаёт только типы из contracts.
export function createUsersService(repository: UsersRepository) {
  return {
    async list(query: UserListQuery): Promise<UserList> {
      const { rows, total } = await repository.list(query);
      return { items: rows.map(toUser), total, page: query.page, pageSize: query.pageSize };
    },

    async findById(id: string): Promise<User | null> {
      const row = await repository.findById(id);
      return row && toUser(row);
    },
  };
}

export type UsersService = ReturnType<typeof createUsersService>;

// Строка из базы → формат контракта. Наружу отдаём только то, что описано в контракте.
function toUser(row: UserRow): User {
  return { id: row.id, name: row.name, email: row.email, createdAt: row.createdAt.toISOString() };
}
