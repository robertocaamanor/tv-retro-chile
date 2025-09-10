import { Test, TestingModule } from '@nestjs/testing';
import { EfemerideController } from './efemeride.controller';
import { EfemerideService } from './efemeride.service';
import { CreateEfemerideDto } from './dto/create-efemeride.dto';
import { UpdateEfemerideDto } from './dto/update-efemeride.dto';

const mockEfemeride = { id: 1, fecha: '2025-09-10', titulo: 'Día especial', descripcion: 'Descripción' };

describe('EfemerideController', () => {
  let controller: EfemerideController;
  let service: EfemerideService;

  beforeEach(async () => {
    const mockService = {
      create: jest.fn().mockResolvedValue(mockEfemeride),
      findAll: jest.fn().mockResolvedValue([mockEfemeride]),
      findOne: jest.fn().mockResolvedValue(mockEfemeride),
      update: jest.fn().mockResolvedValue(mockEfemeride),
      remove: jest.fn().mockResolvedValue(undefined),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [EfemerideController],
      providers: [
        { provide: EfemerideService, useValue: mockService },
      ],
    }).compile();

    controller = module.get<EfemerideController>(EfemerideController);
    service = module.get<EfemerideService>(EfemerideService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('create() should call service and return efemeride', async () => {
    const dto: CreateEfemerideDto = { fecha: '2025-09-10', titulo: 'Día especial', descripcion: 'Descripción' };
    await expect(controller.create(dto)).resolves.toEqual(mockEfemeride);
    expect(service.create).toHaveBeenCalledWith(dto);
  });

  it('findAll() should return array', async () => {
    await expect(controller.findAll()).resolves.toEqual([mockEfemeride]);
    expect(service.findAll).toHaveBeenCalled();
  });

  it('findOne() should return efemeride', async () => {
    await expect(controller.findOne(1)).resolves.toEqual(mockEfemeride);
    expect(service.findOne).toHaveBeenCalledWith(1);
  });

  it('update() should call service and return efemeride', async () => {
    const dto: UpdateEfemerideDto = { titulo: 'Nuevo título' };
    await expect(controller.update(1, dto)).resolves.toEqual(mockEfemeride);
    expect(service.update).toHaveBeenCalledWith(1, dto);
  });

  it('remove() should call service and return undefined', async () => {
    await expect(controller.remove(1)).resolves.toBeUndefined();
    expect(service.remove).toHaveBeenCalledWith(1);
  });
});
