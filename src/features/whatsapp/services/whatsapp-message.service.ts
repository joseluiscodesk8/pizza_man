import type { Order } from "@/features/checkout";
import { AddressService } from "@/features/checkout";
import {
  getItemAdditions,
  getItemTotal,
  getItemUnitTotal
} from "@/features/cart/utils/cart-item.utils";

export class WhatsAppMessageService {
  generate(order: Order): string {
    const lines: string[] = [];

    lines.push("🍕 PEDIDO - PIZZERÍA");
    lines.push("");

    if (order.customer) {
      lines.push("👤 CLIENTE");
      lines.push(`Nombre: ${order.customer.name}`);
      lines.push(`Teléfono: ${order.customer.phone}`);
      lines.push("");
    }

    lines.push("📦 PEDIDO");

    for (const item of order.items) {
      lines.push(`${item.quantity}x ${item.productName}`);

      if (item.type === "pizza") {
        lines.push(`   Tamaño: ${item.sizeName}`);
      }

      if (item.type === "pasta") {
        lines.push(`   Tipo de pasta: ${item.pastaTypeName}`);
      }

      const additions = getItemAdditions(item);

      if (additions.length > 0) {
        const additionsText = additions
          .map(
            (addition) =>
              `${addition.name} (${this.formatCurrency(addition.price)})`,
          )
          .join(", ");

        lines.push(`   Adiciones: ${additionsText}`);
      }

      const unitTotal = getItemUnitTotal(item);

      const itemTotal = getItemTotal(item);

      lines.push(`   Precio unitario: ${this.formatCurrency(unitTotal)}`);

      lines.push(`   Subtotal: ${this.formatCurrency(itemTotal)}`);

      lines.push("");
    }

    lines.push("💰 RESUMEN");

    lines.push(`Subtotal: ${this.formatCurrency(order.subtotal)}`);

    lines.push(`Total: ${this.formatCurrency(order.total)}`);

    if (order.deliveryAddress) {
      lines.push("");

      lines.push("📍 ENTREGA");

      const addressService = new AddressService();
      const formattedAddress = addressService.format(order.deliveryAddress);

      lines.push(`Dirección: ${formattedAddress}`);

      if (order.deliveryAddress.tower) {
        lines.push(`Torre: ${order.deliveryAddress.tower}`);
      }

      if (order.deliveryAddress.buildingName) {
        lines.push(`Edificio: ${order.deliveryAddress.buildingName}`);
      }

      if (order.deliveryAddress.apartment) {
        lines.push(`Apartamento: ${order.deliveryAddress.apartment}`);
      }

      if (order.deliveryAddress.references) {
        lines.push(`Referencias: ${order.deliveryAddress.references}`);
      }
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
