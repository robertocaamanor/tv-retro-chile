import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Canal {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @Column({ nullable: true })
  descripcion?: string;
}
