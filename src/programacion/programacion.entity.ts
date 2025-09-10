import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Canal } from '../canal/canal.entity';

@Entity()
export class Programacion {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Canal)
  @JoinColumn({ name: 'id_canal' })
  canal: Canal;

  @Column()
  dia: string;

  @Column()
  hora: string;

  @Column()
  nombre: string;

  @Column({ nullable: true })
  descripcion?: string;
}
