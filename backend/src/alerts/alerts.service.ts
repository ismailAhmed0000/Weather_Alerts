import { Injectable } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class AlertsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: Prisma.AlertCreateInput) {
    return this.prisma.alert.create({ data });
  }

  async findAll() {
    return this.prisma.alert.findMany();
  }

  async findOne(id: string) {
    return this.prisma.alert.findUnique({ where: { id } });
  }

  async update(id: string, data: Prisma.AlertUpdateInput) {
    return this.prisma.alert.update({ where: { id }, data });
  }

  async remove(id: string) {
    return this.prisma.alert.delete({ where: { id } });
  }
}
