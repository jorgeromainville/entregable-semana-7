import { Type } from 'class-transformer'
import { IsDate, IsEmail, IsNotEmpty, IsString } from 'class-validator'
import { ApiProperty } from '@nestjs/swagger'

export class CreatePacienteDto {
  @ApiProperty({ example: 'Ana' })
  @IsString()
  @IsNotEmpty({ message: 'Este campo es obligatorio' })
  nombre!: string

  @ApiProperty({ example: 'Perez' })
  @IsString()
  @IsNotEmpty({ message: 'Este campo es obligatorio' })
  apellido!: string

  @ApiProperty({ example: 'ana@mail.com' })
  @IsEmail({}, { message: 'El correo no tiene un formato válido' })
  email!: string


  @ApiProperty({ example: '1990-01-01' })
  @Type(() => Date)
  @IsDate({ message: 'La fecha debe ser una fecha válida' })
  fechaNacimiento!: Date
}
