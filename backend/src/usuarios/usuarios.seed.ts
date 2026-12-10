import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { Cuadrilla } from '../cuadrillas/cuadrilla.entity';
import { RolUsuario, Usuario } from './usuario.entity';

@Injectable()
export class UsuariosSeed implements OnModuleInit {
  constructor(
    @InjectRepository(Usuario) private readonly usuarios: Repository<Usuario>,
    @InjectRepository(Cuadrilla) private readonly cuadrillas: Repository<Cuadrilla>,
  ) {}

  async onModuleInit(): Promise<void> {
    const cuadrilla = await this.obtenerCuadrilla();
    await this.crearSiNoExiste('Administrador de pruebas', 'admin.pruebas', 'Admin123!', RolUsuario.ADMINISTRADOR, null);
    await this.crearSiNoExiste('Revisor de pruebas', 'revisor.pruebas', 'Revisor123!', RolUsuario.REVISOR, null);
    await this.crearSiNoExiste('Responsable de cuadrilla de pruebas', 'cuadrilla.pruebas', 'Cuadrilla123!', RolUsuario.CUADRILLA, cuadrilla.id);
  }

  private async obtenerCuadrilla(): Promise<Cuadrilla> {
    const existente = await this.cuadrillas.findOne({ where: { nombre: 'Cuadrilla Centro - Pruebas' } });
    if (existente) return existente;
    return this.cuadrillas.save(this.cuadrillas.create({
      nombre: 'Cuadrilla Centro - Pruebas',
      responsable: 'Responsable de cuadrilla de pruebas',
      telefono: '2280000000',
      activo: true,
    }));
  }

  private async crearSiNoExiste(nombre: string, usuario: string, contrasena: string, rol: RolUsuario, cuadrillaId: number | null): Promise<void> {
    const existente = await this.usuarios.findOne({ where: { usuario } });
    if (existente) return;
    await this.usuarios.save(this.usuarios.create({
      nombre,
      usuario,
      passwordHash: await bcrypt.hash(contrasena, 10),
      rol,
      cuadrillaId,
      activo: true,
    }));
  }
}
