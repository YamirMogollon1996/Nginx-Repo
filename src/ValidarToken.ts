import { IsString, IsNotEmpty, IsNumber } from "class-validator"
export class DtoValidtorFactura {


    @IsNotEmpty()
    @IsNumber({}, { message: 'El monto debe ser un número' })
    monto!: number;

}