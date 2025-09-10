import { Test, TestingModule } from '@nestjs/testing';
import { ProgramacionController } from './programacion.controller';
import { ProgramacionService } from './programacion.service';
import { CreateProgramacionDto } from './dto/create-programacion.dto';
import { UpdateProgramacionDto } from './dto/update-programacion.dto';

const mockProgramacion = { id: 1, dia: 'Lunes', hora: '20:00', nombre: 'Noticias', descripcion: 'Noticiero', canal: { id: 1, nombre: 'Canal 13', descripcion: 'Canal histórico' } };

describe('ProgramacionController', () => {
  let controller: ProgramacionController;
  let service: ProgramacionService;

  beforeEach(async () => {
    const mockService = {
      create: jest.fn().mockResolvedValue(mockProgramacion),
      findAll: jest.fn().mockResolvedValue([mockProgramacion]),
      findOne: jest.fn().mockResolvedValue(mockProgramacion),
      update: jest.fn().mockResolvedValue(mockProgramacion),
      remove: jest.fn().mockResolvedValue(undefined),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProgramacionController],
      providers: [
        { provide: ProgramacionService, useValue: mockService },
      ],
    }).compile();

    controller = module.get<ProgramacionController>(ProgramacionController);
    service = module.get<ProgramacionService>(ProgramacionService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('create() should call service and return programacion', async () => {
    const dto: CreateProgramacionDto = { id_canal: 1, dia: 'Lunes', hora: '20:00', nombre: 'Noticias', descripcion: 'Noticiero' };
    await expect(controller.create(dto)).resolves.toEqual(mockProgramacion);
    expect(service.create).toHaveBeenCalledWith(dto);
  });

  it('findAll() should return array', async () => {
    await expect(controller.findAll()).resolves.toEqual([mockProgramacion]);
    expect(service.findAll).toHaveBeenCalled();
  });

  it('findOne() should return programacion', async () => {
    await expect(controller.findOne(1)).resolves.toEqual(mockProgramacion);
    expect(service.findOne).toHaveBeenCalledWith(1);
  });

  it('update() should call service and return programacion', async () => {
    const dto: UpdateProgramacionDto = { nombre: 'Nuevo nombre' };
    await expect(controller.update(1, dto)).resolves.toEqual(mockProgramacion);
    expect(service.update).toHaveBeenCalledWith(1, dto);
  });

  it('remove() should call service and return undefined', async () => {
    await expect(controller.remove(1)).resolves.toBeUndefined();
    expect(service.remove).toHaveBeenCalledWith(1);
  });
});
