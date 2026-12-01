import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsInt, IsOptional, IsPositive, IsString } from 'class-validator';

export class CreateCitaDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  @IsPositive()
  pacienteId!: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  @IsPositive()
  medicoId!: number;

  @ApiProperty({ example: '2026-12-10T10:00:00.000Z' })
  @IsDateString()
  fechaCita!: string;

  @ApiPropertyOptional({ example: 'Consulta general' })
  @IsOptional()
  @IsString()
  motivo?: string;
}