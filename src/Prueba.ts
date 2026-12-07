import { Factura } from "./entities/factura.js";      
export  let datos =  new Factura('ID_COMMIT_DATA',new Date(),  [{
    cantidad :120 ,
    porcentajeImpuesto:13,
    precioUnitario: 100,
    producto: 'VictorDatos'
}] )     

export const claseMogollon  = new Factura('ID_DATA_COMMIT' , new Date(), [{
                cantidad:100 , 
                porcentajeImpuesto :14,
                precioUnitario:200,
                producto:'Buenos dias '
}])



