import { prisma } from '../config/db';
import { Prisma, User } from '@prisma/client';
import { IUserRepository } from '../interfaces/user.repository.interface';

export class UserRepository implements IUserRepository {
  async findByEmail(email: string): Promise<User | null> {
    return prisma.user.findUnique({ where: { email } });
  }

  async findById(id: string): Promise<Partial<User> | null> {
    return prisma.user.findUnique({
      where: { id },
      select: { id: true, name: true, email: true, phone: true, role: true, createdAt: true },
    });
  }

  async count(): Promise<number> {
    return prisma.user.count();
  }

  async create(data: Prisma.UserCreateInput): Promise<User> {
    return prisma.user.create({ data });
  }

  async update(id: string, data: Prisma.UserUpdateInput): Promise<User> {
    return prisma.user.update({ where: { id }, data });
  }

  async delete(id: string): Promise<User> {
    return prisma.user.delete({ where: { id } });
  }

  async findMany(args?: Prisma.UserFindManyArgs): Promise<Partial<User>[]> {
    return prisma.user.findMany({
      ...args,
      select: { id: true, name: true, email: true, phone: true, role: true, createdAt: true }
    });
  }

  async exists(email: string): Promise<boolean> {
    const count = await prisma.user.count({ where: { email } });
    return count > 0;
  }
}

export const userRepository = new UserRepository();
