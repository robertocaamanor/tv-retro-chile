import { Test, TestingModule } from '@nestjs/testing';
import { EfemerideService } from './efemeride.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Efemeride } from './efemeride.entity';
import { Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';

const mockEfemeride = { id: 1, fecha: '2025-09-10', titulo: 'Día especial', descripcion: 'Descripción' };

describe('EfemerideService', () => {
  let service: EfemerideService;
  let repo: Repository<Efemeride>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EfemerideService,
        {
          provide: getRepositoryToken(Efemeride),
          useValue: {
            create: jest.fn().mockImplementation(dto => dto),
            save: jest.fn().mockResolvedValue(mockEfemeride),
            find: jest.fn().mockResolvedValue([mockEfemeride]),
            findOneBy: jest.fn().mockImplementation(({ id }) => id === 1 ? mockEfemeride : null),
            delete: jest.fn().mockImplementation(id => ({ affected: id === 1 ? 1 : 0 })),
          },
        },
      ],
    }).compile();

    service = module.get<EfemerideService>(EfemerideService);
    repo = module.get<Repository<Efemeride>>(getRepositoryToken(Efemeride));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('create() should save an efemeride', async () => {
    const dto = { fecha: '2025-09-10', titulo: 'Día especial', descripcion: 'Descripción' };
    await expect(service.create(dto)).resolves.toEqual(mockEfemeride);
    expect(repo.create).toHaveBeenCalledWith(dto);
    expect(repo.save).toHaveBeenCalled();
  });

  it('findAll() should return array', async () => {
    await expect(service.findAll()).resolves.toEqual([mockEfemeride]);
    expect(repo.find).toHaveBeenCalled();
  });

  it('findOne() should return efemeride if found', async () => {
    await expect(service.findOne(1)).resolves.toEqual(mockEfemeride);
  });

  it('findOne() should throw if not found', async () => {
    await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
  });

  it('update() should update and return efemeride', async () => {
    const dto = { titulo: 'Nuevo título' };
    await expect(service.update(1, dto)).resolves.toEqual(mockEfemeride);
    expect(repo.findOneBy).toHaveBeenCalledWith({ id: 1 });
    expect(repo.save).toHaveBeenCalled();
  });

  it('update() should throw if not found', async () => {
    await expect(service.update(999, { titulo: 'X' })).rejects.toThrow(NotFoundException);
  });

  it('remove() should delete efemeride', async () => {
    await expect(service.remove(1)).resolves.toBeUndefined();
    expect(repo.delete).toHaveBeenCalledWith(1);
  });

  it('remove() should throw if not found', async () => {
    await expect(service.remove(999)).rejects.toThrow(NotFoundException);
  });
});
