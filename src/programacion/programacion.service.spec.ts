import { Test, TestingModule } from '@nestjs/testing';
import { ProgramacionService } from './programacion.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Programacion } from './programacion.entity';
import { Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';

const mockProgramacion = { id: 1, dia: 'Lunes', hora: '20:00', nombre: 'Noticias', descripcion: 'Noticiero', canal: { id: 1 } };

describe('ProgramacionService', () => {
  let service: ProgramacionService;
  let repo: Repository<Programacion>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProgramacionService,
        {
          provide: getRepositoryToken(Programacion),
          useValue: {
            create: jest.fn().mockImplementation(dto => dto),
            save: jest.fn().mockResolvedValue(mockProgramacion),
            find: jest.fn().mockResolvedValue([mockProgramacion]),
            findOne: jest.fn().mockImplementation(({ where: { id } }) => id === 1 ? mockProgramacion : null),
            findOneBy: jest.fn().mockImplementation(({ id }) => id === 1 ? mockProgramacion : null),
            delete: jest.fn().mockImplementation(id => ({ affected: id === 1 ? 1 : 0 })),
          },
        },
      ],
    }).compile();

    service = module.get<ProgramacionService>(ProgramacionService);
    repo = module.get<Repository<Programacion>>(getRepositoryToken(Programacion));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('create() should save a programacion', async () => {
    const dto = { nombre: 'Noticias', dia: 'Lunes', hora: '20:00', canal: { id: 1 } };
    await expect(service.create(dto)).resolves.toEqual(mockProgramacion);
    expect(repo.create).toHaveBeenCalledWith(dto);
    expect(repo.save).toHaveBeenCalled();
  });

  it('findAll() should return array', async () => {
    await expect(service.findAll()).resolves.toEqual([mockProgramacion]);
    expect(repo.find).toHaveBeenCalledWith({ relations: ['canal'] });
  });

  it('findOne() should return programacion if found', async () => {
    await expect(service.findOne(1)).resolves.toEqual(mockProgramacion);
  });

  it('findOne() should throw if not found', async () => {
    await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
  });

  it('update() should update and return programacion', async () => {
    const dto = { nombre: 'Nuevo nombre' };
    await expect(service.update(1, dto)).resolves.toEqual(mockProgramacion);
    expect(repo.findOneBy).toHaveBeenCalledWith({ id: 1 });
    expect(repo.save).toHaveBeenCalled();
  });

  it('update() should throw if not found', async () => {
    await expect(service.update(999, { nombre: 'X' })).rejects.toThrow(NotFoundException);
  });

  it('remove() should delete programacion', async () => {
    await expect(service.remove(1)).resolves.toBeUndefined();
    expect(repo.delete).toHaveBeenCalledWith(1);
  });

  it('remove() should throw if not found', async () => {
    await expect(service.remove(999)).rejects.toThrow(NotFoundException);
  });
});
