import { Test, TestingModule } from '@nestjs/testing';
import { CanalController } from './canal.controller';
import { CanalService } from './canal.service';
import { CreateCanalDto } from './dto/create-canal.dto';
import { UpdateCanalDto } from './dto/update-canal.dto';

const mockCanal = { id: 1, nombre: 'Canal 13', descripcion: 'Canal histórico' };

describe('CanalController', () => {
  let controller: CanalController;
  let service: CanalService;

  beforeEach(async () => {
    const mockService = {
      create: jest.fn().mockResolvedValue(mockCanal),
      findAll: jest.fn().mockResolvedValue([mockCanal]),
      findOne: jest.fn().mockResolvedValue(mockCanal),
      update: jest.fn().mockResolvedValue(mockCanal),
      remove: jest.fn().mockResolvedValue(undefined),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [CanalController],
      providers: [
        { provide: CanalService, useValue: mockService },
      ],
    }).compile();

    controller = module.get<CanalController>(CanalController);
    service = module.get<CanalService>(CanalService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('create() should call service and return canal', async () => {
    const dto: CreateCanalDto = { nombre: 'Canal 13', descripcion: 'Canal histórico' };
    await expect(controller.create(dto)).resolves.toEqual(mockCanal);
    expect(service.create).toHaveBeenCalledWith(dto);
  });

  it('findAll() should return array', async () => {
    await expect(controller.findAll()).resolves.toEqual([mockCanal]);
    expect(service.findAll).toHaveBeenCalled();
  });

  it('findOne() should return canal', async () => {
    await expect(controller.findOne(1)).resolves.toEqual(mockCanal);
    expect(service.findOne).toHaveBeenCalledWith(1);
  });

  it('update() should call service and return canal', async () => {
    const dto: UpdateCanalDto = { nombre: 'Nuevo Canal' };
    await expect(controller.update(1, dto)).resolves.toEqual(mockCanal);
    expect(service.update).toHaveBeenCalledWith(1, dto);
  });

  it('remove() should call service and return undefined', async () => {
    await expect(controller.remove(1)).resolves.toBeUndefined();
    expect(service.remove).toHaveBeenCalledWith(1);
  });
});
