import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsEmail,
  IsEnum,
  IsInt,
  IsISO8601,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  Min,
  ValidateNested,
} from 'class-validator';

class IdentificacionDto {
  @IsString() nombre!: string;
  @IsEnum(['F', 'M', 'Otro', '']) sexo!: 'F' | 'M' | 'Otro' | '';
  @IsOptional() @IsISO8601() fechaNacimiento?: string;
  @IsOptional() @IsString() telefono?: string;
  @IsOptional() @IsEmail() email?: string;
  @IsOptional() @IsString() cp?: string;
  @IsOptional() @IsString() medico?: string;
}

class RespuestasDto {
  @IsString() nombre!: string;
  @IsEnum(['F', 'M', 'Otro', '']) sexo!: 'F' | 'M' | 'Otro' | '';
  @IsOptional() @IsISO8601() fechaNacimiento?: string;
  @IsInt() @Min(0) @Max(120) edad!: number;
  @IsOptional() @IsString() telefono?: string;
  @IsOptional() @IsEmail() email?: string;
  @IsOptional() @IsString() cp?: string;
  @IsOptional() @IsString() medico?: string;

  @IsBoolean() fumaOFumo!: boolean;
  @IsInt() @Min(0) @Max(80) aniosFumando!: number;
  @IsInt() @Min(0) @Max(100) cigsPorDia!: number;

  @IsBoolean() expBiomasa!: boolean;
  @IsInt() @Min(0) @Max(80) aniosBiomasa!: number;
  @IsInt() @Min(0) @Max(24) horasPorDiaBiomasa!: number;

  @IsBoolean() familiarCaPulmon!: boolean;
  @IsBoolean() tosTresMeses!: boolean;
  @IsBoolean() tosConSangre!: boolean;
  @IsBoolean() perdidaPesoInexplicable!: boolean;
  @IsBoolean() expoRadon!: boolean;
}

class ResultadosDto {
  @IsNumber() packYears!: number;
  @IsNumber() indiceExposicion!: number;
  @IsBoolean() tabaquismoByIT!: boolean;
  @IsBoolean() tabaquismoByYears!: boolean;
  @IsBoolean() biomasaCumple!: boolean;
  @IsBoolean() requiresScreening!: boolean;
  @IsBoolean() tabaquismoCumple!: boolean;
}

export class SubmitScreeningDto {
  @IsISO8601() submittedAt!: string;
  @IsString() clientVersion!: string;

  @ValidateNested() @Type(() => IdentificacionDto) identificacion!: IdentificacionDto;
  @ValidateNested() @Type(() => RespuestasDto) respuestas!: RespuestasDto;
  @ValidateNested() @Type(() => ResultadosDto) resultados!: ResultadosDto;

  @IsNumber() pack_years!: number;
  @IsNumber() exposicion_ib!: number;
  @IsBoolean() tabaquismo_cumple!: boolean;
}


