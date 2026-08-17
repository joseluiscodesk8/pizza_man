import type { Order } from "@/features/checkout";
import { AddressService } from "@/features/checkout";

export class WhatsAppMessageService {
  generate(order: Order): string {
    const lines: string[] = [];

    const addressService = new AddressService();

    const formattedAddress = addressService.format(order.deliveryAddress);

    lines.push("🍕 PEDIDO - PIZZERÍA");
    lines.push("");

    lines.push("👤 CLIENTE");
    lines.push(`Nombre: ${order.customer.name}`);
    lines.push(`Teléfono: ${order.customer.phone}`);
    lines.push("");

    lines.push("📦 PEDIDO");

    for (const item of order.items) {
      lines.push(`${item.quantity}x ${item.productName}`);

      if (item.sizeName) {
        lines.push(`   Tamaño: ${item.sizeName}`);
      }

      if (item.additions.length > 0) {
        const additions = item.additions
          .map(
            (addition) =>
              `${addition.name} (${this.formatCurrency(addition.price)})`,
          )
          .join(", ");

        lines.push(`   Adiciones: ${additions}`);
      }

      const additionsTotal = item.additions.reduce(
        (total, addition) => total + addition.price,
        0,
      );

      const unitTotal = item.unitPrice + additionsTotal;

      const itemTotal = unitTotal * item.quantity;

      lines.push(`   Precio unitario: ${this.formatCurrency(unitTotal)}`);

      lines.push(`   Subtotal: ${this.formatCurrency(itemTotal)}`);

      lines.push("");
    }

    lines.push("💰 RESUMEN");

    lines.push(`Subtotal: ${this.formatCurrency(order.subtotal)}`);

    lines.push(`Total: ${this.formatCurrency(order.total)}`);

    lines.push("");

    lines.push("📍 ENTREGA");

    lines.push(`Dirección: ${formattedAddress}`);

    if (order.deliveryAddress.tower) {
      lines.push(`Torre: ${order.deliveryAddress.tower}`);
    }

    if (order.deliveryAddress.apartment) {
      lines.push(`Apartamento: ${order.deliveryAddress.apartment}`);
    }

    if (order.deliveryAddress.references) {
      lines.push(`Referencias: ${order.deliveryAddress.references}`);
    }

    lines.push("");

    lines.push("💳 PAGO");

    lines.push(`Método: ${this.getPaymentMethodLabel(order.paymentMethod)}`);

    if (order.observations) {
      lines.push("");

      lines.push("📝 OBSERVACIONES");

      lines.push(order.observations);
    }

    return lines.join("\n");
  }

  private formatCurrency(value: number): string {
    return `$${value.toLocaleString("es-CO")}`;
  }

  private getPaymentMethodLabel(paymentMethod: Order["paymentMethod"]): string {
    switch (paymentMethod) {
      case "cash":
        return "Efectivo";

      case "transfer":
        return "Transferencia";

      default:
        return paymentMethod;
    }
  }
}
