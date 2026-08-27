"use client";

import type { Order } from "@/features/checkout";

import { WhatsAppMessageService } from "../services/whatsapp-message.service";
import { WhatsAppUrlService } from "../services/whatsapp-url.service";

interface WhatsAppButtonProps {
  order: Order;
}

const WHATSAPP_PHONE = "+573053584113";

export function WhatsAppButton({
  order,
}: WhatsAppButtonProps) {
  const handleClick = () => {
    const messageService =
      new WhatsAppMessageService();

    const urlService =
      new WhatsAppUrlService(
        WHATSAPP_PHONE
      );

    const message =
      messageService.generate(order);

    const whatsappUrl =
      urlService.generate(message);

    window.open(
      whatsappUrl,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <button
      type="button"
      aria-label="Enviar pedido por WhatsApp"
      onClick={handleClick}
    >
      <span aria-hidden="true">🟢</span> Enviar
    </button>
  );
}