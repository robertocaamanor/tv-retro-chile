import { Test, TestingModule } from '@nestjs/testing';
import { CanalService } from './canal.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Canal } from './canal.entity';
import { Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';

const mockCanal = { id: 1, nombre: 'Canal 13', descripcion: 'Canal histórico' };

describe('CanalService', () => {
  let service: CanalService;
  let repo: Repository<Canal>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CanalService,
        {
          provide: getRepositoryToken(Canal),
          useValue: {
            create: jest.fn().mockImplementation(dto => dto),
            save: jest.fn().mockResolvedValue(mockCanal),
            find: jest.fn().mockResolvedValue([mockCanal]),
            findOneBy: jest.fn().mockImplementation(({ id }) => id === 1 ? mockCanal : null),
            delete: jest.fn().mockImplementation(id => ({ affected: id === 1 ? 1 : 0 })),
          },
        },
      ],
    }).compile();

    service = module.get<CanalService>(CanalService);
    repo = module.get<Repository<Canal>>(getRepositoryToken(Canal));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('create() should save a canal', async () => {
    const dto = { nombre: 'Canal 13', descripcion: 'Canal histórico' };
    await expect(service.create(dto)).resolves.toEqual(mockCanal);
    expect(repo.create).toHaveBeenCalledWith(dto);
    expect(repo.save).toHaveBeenCalled();
  });

  it('findAll() should return array', async () => {
    await expect(service.findAll()).resolves.toEqual([mockCanal]);
    expect(repo.find).toHaveBeenCalled();
  });

  it('findOne() should return canal if found', async () => {
    await expect(service.findOne(1)).resolves.toEqual(mockCanal);
  });

  it('findOne() should throw if not found', async () => {
    await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
  });

  it('update() should update and return canal', async () => {
    const dto = { nombre: 'Nuevo nombre' };
    await expect(service.update(1, dto)).resolves.toEqual(mockCanal);
    expect(repo.findOneBy).toHaveBeenCalledWith({ id: 1 });
    expect(repo.save).toHaveBeenCalled();
  });

  it('update() should throw if not found', async () => {
    await expect(service.update(999, { nombre: 'X' })).rejects.toThrow(NotFoundException);
  });

  it('remove() should delete canal', async () => {
    await expect(service.remove(1)).resolves.toBeUndefined();
    expect(repo.delete).toHaveBeenCalledWith(1);
  });

  it('remove() should throw if not found', async () => {
    await expect(service.remove(999)).rejects.toThrow(NotFoundException);
  });
});
