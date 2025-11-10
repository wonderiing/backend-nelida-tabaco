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

class IdentificacionUpdateDto {
  @IsOptional() @IsString() nombre?: string;
  @IsOptional() @IsEnum(['F', 'M', 'Otro', '']) sexo?: 'F' | 'M' | 'Otro' | '';
  @IsOptional() @IsISO8601() fechaNacimiento?: string;
  @IsOptional() @IsString() telefono?: string;
  @IsOptional() @IsEmail() email?: string;
  @IsOptional() @IsString() cp?: string;
  @IsOptional() @IsString() medico?: string;
}

class RespuestasUpdateDto {
  @IsOptional() @IsString() nombre?: string;
  @IsOptional() @IsEnum(['F', 'M', 'Otro', '']) sexo?: 'F' | 'M' | 'Otro' | '';
  @IsOptional() @IsISO8601() fechaNacimiento?: string;
  @IsOptional() @IsInt() @Min(0) @Max(120) edad?: number;
  @IsOptional() @IsString() telefono?: string;
  @IsOptional() @IsEmail() email?: string;
  @IsOptional() @IsString() cp?: string;
  @IsOptional() @IsString() medico?: string;

  @IsOptional() @IsBoolean() fumaOFumo?: boolean;
  @IsOptional() @IsInt() @Min(0) @Max(80) aniosFumando?: number;
  @IsOptional() @IsInt() @Min(0) @Max(100) cigsPorDia?: number;

  @IsOptional() @IsBoolean() expBiomasa?: boolean;
  @IsOptional() @IsInt() @Min(0) @Max(80) aniosBiomasa?: number;
  @IsOptional() @IsInt() @Min(0) @Max(24) horasPorDiaBiomasa?: number;

  @IsOptional() @IsBoolean() familiarCaPulmon?: boolean;
  @IsOptional() @IsBoolean() tosTresMeses?: boolean;
  @IsOptional() @IsBoolean() tosConSangre?: boolean;
  @IsOptional() @IsBoolean() perdidaPesoInexplicable?: boolean;
  @IsOptional() @IsBoolean() expoRadon?: boolean;
}

class ResultadosUpdateDto {
  @IsOptional() @IsNumber() packYears?: number;
  @IsOptional() @IsNumber() indiceExposicion?: number;
  @IsOptional() @IsBoolean() tabaquismoByIT?: boolean;
  @IsOptional() @IsBoolean() tabaquismoByYears?: boolean;
  @IsOptional() @IsBoolean() biomasaCumple?: boolean;
  @IsOptional() @IsBoolean() requiresScreening?: boolean;
  @IsOptional() @IsBoolean() tabaquismoCumple?: boolean;
}

export class UpdateScreeningDto {
  @IsOptional() @IsISO8601() submittedAt?: string;
  @IsOptional() @IsString() clientVersion?: string;

  @IsOptional() @ValidateNested() @Type(() => IdentificacionUpdateDto) identificacion?: IdentificacionUpdateDto;
  @IsOptional() @ValidateNested() @Type(() => RespuestasUpdateDto) respuestas?: RespuestasUpdateDto;
  @IsOptional() @ValidateNested() @Type(() => ResultadosUpdateDto) resultados?: ResultadosUpdateDto;

  @IsOptional() @IsNumber() pack_years?: number;
  @IsOptional() @IsNumber() exposicion_ib?: number;
  @IsOptional() @IsBoolean() tabaquismo_cumple?: boolean;
}


