import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SubmitScreeningDto } from './dto/submit-screening.dto';
import { Screening } from './entities/screening.entity';
import { UpdateScreeningDto } from './dto/update-screening.dto';

type CreateResponse = {
  ok: true;
  id: string;
  submittedAt: string;
  requiresScreening: boolean;
};

@Injectable()
export class ScreeningsService {
  constructor(
    @InjectRepository(Screening)
    private readonly screeningsRepo: Repository<Screening>,
  ) {}

  async create(payload: SubmitScreeningDto) {
    const entity = this.screeningsRepo.create({
      submittedAt: payload.submittedAt,
      clientVersion: payload.clientVersion,
      identificacion: payload.identificacion as unknown as Record<string, unknown>,
      respuestas: payload.respuestas as unknown as Record<string, unknown>,
      resultados: payload.resultados as unknown as Record<string, unknown>,
      pack_years: payload.pack_years,
      exposicion_ib: payload.exposicion_ib,
      tabaquismo_cumple: payload.tabaquismo_cumple,
    });

    const saved = await this.screeningsRepo.save(entity);

    const response: CreateResponse = {
      ok: true,
      id: String(saved.id),
      submittedAt: payload.submittedAt,
      requiresScreening: payload.resultados?.requiresScreening ?? false,
    };
    return response;
  }

  async findAll() {
    return this.screeningsRepo.find({
      order: { id: 'DESC' },
      take: 100,
    });
  }

  async findOne(id: number) {
    return this.screeningsRepo.findOneBy({ id });
  }

  async updateReplace(id: number, dto: SubmitScreeningDto) {
    await this.screeningsRepo.update(
      { id },
      {
        submittedAt: dto.submittedAt,
        clientVersion: dto.clientVersion,
        identificacion: dto.identificacion as any,
        respuestas: dto.respuestas as any,
        resultados: dto.resultados as any,
        pack_years: dto.pack_years,
        exposicion_ib: dto.exposicion_ib,
        tabaquismo_cumple: dto.tabaquismo_cumple,
      },
    );
    return this.findOne(id);
  }

  async updatePartial(id: number, dto: UpdateScreeningDto) {
    await this.screeningsRepo.update({ id }, { ...dto } as any);
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.screeningsRepo.delete({ id });
    return { ok: true };
  }
}


