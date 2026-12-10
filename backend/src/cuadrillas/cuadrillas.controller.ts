import {
  Body,
  Controller,
  ForbiddenException,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { Request } from 'express';
import { AuthGuard } from '../auth/auth.guard';
import { CuadrillasService } from './cuadrillas.service';

interface UsuarioToken {
  sub: number;
  usuario: string;
  rol: string;
  cuadrillaId?: number | null;
}

@Controller('cuadrillas')
@UseGuards(AuthGuard)
export class CuadrillasController {
  constructor(
    private readonly cuadrillasService:
      CuadrillasService,
  ) {}

  private validarAdministrador(
    request: Request & {
      user?: UsuarioToken;
    },
  ) {
    if (request.user?.rol !== 'Administrador') {
      throw new ForbiddenException(
        'Solo un administrador puede administrar cuadrillas.',
      );
    }
  }

  @Get()
  listar(
    @Req()
    request: Request & {
      user?: UsuarioToken;
    },
  ) {
    this.validarAdministrador(request);

    return this.cuadrillasService.listar();
  }

  @Post()
  crear(
    @Req()
    request: Request & {
      user?: UsuarioToken;
    },

    @Body()
    datos: {
      nombre: string;
      responsable: string;
      telefono?: string;
    },
  ) {
    this.validarAdministrador(request);

    return this.cuadrillasService.crear(
      datos,
    );
  }

  @Patch(':id')
  actualizar(
    @Req()
    request: Request & {
      user?: UsuarioToken;
    },

    @Param(
      'id',
      ParseIntPipe,
    )
    id: number,

    @Body()
    datos: {
      nombre: string;
      responsable: string;
      telefono?: string;
    },
  ) {
    this.validarAdministrador(request);

    return this.cuadrillasService.actualizar(
      id,
      datos,
    );
  }

  @Patch(':id/baja')
  darDeBaja(
    @Req()
    request: Request & {
      user?: UsuarioToken;
    },

    @Param(
      'id',
      ParseIntPipe,
    )
    id: number,
  ) {
    this.validarAdministrador(request);

    return this.cuadrillasService.darDeBaja(
      id,
    );
  }
}
