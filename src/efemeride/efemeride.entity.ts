import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Efemeride {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'date' })
  fecha: string;

  @Column()
  titulo: string;

  @Column({ nullable: true })
  descripcion?: string;
}
