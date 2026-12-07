export class Factura {
  constructor(
    public readonly id: string,
    public readonly fecha: Date,
    public readonly detalles: readonly {
      producto: string;
      cantidad: number;
      precioUnitario: number;
      porcentajeImpuesto: number;
    }[],
  ) {
    if (!id.trim()) {
      throw new Error("La factura debe tener un id.");
    }

    if (Number.isNaN(fecha.getTime())) {
      throw new Error("La fecha de la factura no es válida.");
    }

    for (const detalle of detalles) {
      if (!detalle.producto.trim()) {
        throw new Error("Cada detalle debe tener un producto.");
      }

      if (!Number.isFinite(detalle.cantidad) || detalle.cantidad <= 0) {
        throw new Error("La cantidad debe ser un número mayor que cero.");
      }

      if (!Number.isFinite(detalle.precioUnitario) || detalle.precioUnitario < 0) {
        throw new Error("El precio unitario debe ser un número no negativo.");
      }

      if (
        !Number.isFinite(detalle.porcentajeImpuesto) ||
        detalle.porcentajeImpuesto < 0 ||
        detalle.porcentajeImpuesto > 100
      ) {
        throw new Error("El porcentaje de impuesto debe estar entre 0 y 100.");
      }
    }
  }
  get subtotal(): number {
    return this.roundCurrency(
      this.detalles.reduce(
        (total, detalle) =>
          total + this.roundCurrency(detalle.cantidad * detalle.precioUnitario),
        0,
      ),
    );
  } 
  get impuesto(): number {
    return this.roundCurrency(
      this.detalles.reduce((total, detalle) => {
        const subtotal = this.roundCurrency(
          detalle.cantidad * detalle.precioUnitario,
        );
        return total + this.roundCurrency(
          subtotal * (detalle.porcentajeImpuesto / 100),
        );
      }, 0),
    );
  }

  get total(): number {
    return this.roundCurrency(this.subtotal + this.impuesto);
  } 
  

  private roundCurrency(amount: number): number {
    return Math.round((amount + Number.EPSILON) * 100) / 100;
  }
}
