import { IsString, IsNumber, IsNotEmpty, IsDateString, IsOptional, IsBoolean, MaxLength, Min} from 'class-validator'

// DTO para creacion de eventos
export class CreateEventoDto {

    /* titulo del evento  */
    @IsString()
    @IsNotEmpty() // no nulo ni vacio
    @MaxLength(150) // limitado a 150 caracteres
    titulo!: string;

    /* descripcion del evento */
    @IsString()
    @IsOptional() // puede ser nulo o vacio
    descripcion?: string;

    @IsDateString() // formato de fecha valido
    @IsNotEmpty() // no nulo ni vacio
    fecha!: string;

    @IsString()
    @IsNotEmpty() // no nulo ni vacio
    @MaxLength(150) // limitado a 150 caracteres
    ubicacion!: string;

    @IsNumber()
    @IsNotEmpty() // no nulo ni vacio
    @Min(0) // precio minimo de 0 (para evitar precios negativos)
    precio!: number;

    @IsBoolean()
    @IsOptional() // puede ser nulo o vacio
    publicado?: boolean;

    @IsNumber()
    @IsNotEmpty() // no nulo ni vacio
    organizador_id!: number;
}
