import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Usuario } from './usuario.entity';
import { UsuariosService } from './usuarios.service';
import { UsuariosSeed } from './usuarios.seed';
import { Cuadrilla } from '../cuadrillas/cuadrilla.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Usuario, Cuadrilla])],
  providers: [UsuariosService, UsuariosSeed],
  exports: [UsuariosService],
})
export class UsuariosModule {}
