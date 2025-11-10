import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'screenings' })
export class Screening {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'timestamptz' })
  submittedAt!: string;

  @Column({ type: 'varchar', length: 64 })
  clientVersion!: string;

  @Column({ type: 'jsonb' })
  identificacion!: Record<string, unknown>;

  @Column({ type: 'jsonb' })
  respuestas!: Record<string, unknown>;

  @Column({ type: 'jsonb' })
  resultados!: Record<string, unknown>;

  @Column({ type: 'double precision' })
  pack_years!: number;

  @Column({ type: 'double precision' })
  exposicion_ib!: number;

  @Column({ type: 'boolean' })
  tabaquismo_cumple!: boolean;

  @Column({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
  createdAt!: Date;
}


