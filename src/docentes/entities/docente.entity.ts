import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity({ name: 'docente', schema: 'docentes' })
export class Docente {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 60 })
  nombres!: string;

  @Column({ length: 60 })
  apellidos!: string;

  @Column({ length: 40, nullable: true })
  email!: string;

  @Column({ type: 'text', nullable: true })
  direccion!: string;

  @Column({ length: 30, nullable: true })
  cedula!: string;

  @Column({ length: 10, nullable: true })
  telefono!: string;

  @Column()
  etnia_id!: number;

  @Column()
  cargo_id!: number;

  @Column()
  sexo_id!: number;

  @CreateDateColumn({ type: 'timestamp', precision: 0, nullable: true })
  created_at!: Date;

  @UpdateDateColumn({ type: 'timestamp', precision: 0, nullable: true })
  updated_at!: Date;
}