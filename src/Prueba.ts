import { Factura } from "./entities/factura.js";



export  let datos =  new Factura('ID_COMMIT_DATA',new Date(),  [{
    cantidad :120 ,
    porcentajeImpuesto:13,
    precioUnitario: 100,
    producto: 'VictorDatos'
}] )

