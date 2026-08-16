"use client";

import {
  useState
} from "react";

import type {
  CheckoutFormData,
  PaymentMethod
} from "../types/checkout.types";

interface CheckoutFormProps {
  onSubmit: (
    data: CheckoutFormData
  ) => void;
}

const initialForm: CheckoutFormData = {
  customer: {
    name: "",
    phone: ""
  },

  deliveryAddress: {
    address: "",
    tower: "",
    apartment: "",
    references: ""
  },

  paymentMethod: "cash",

  observations: ""
};

export function CheckoutForm({
  onSubmit
}: CheckoutFormProps) {
  const [
    form,
    setForm
  ] = useState<CheckoutFormData>(
    initialForm
  );

  const updateCustomer = (
    field: "name" | "phone",
    value: string
  ) => {
    setForm((current) => ({
      ...current,

      customer: {
        ...current.customer,
        [field]: value
      }
    }));
  };

  const updateAddress = (
    field:
      | "address"
      | "tower"
      | "apartment"
      | "references",
    value: string
  ) => {
    setForm((current) => ({
      ...current,

      deliveryAddress: {
        ...current.deliveryAddress,
        [field]: value
      }
    }));
  };

  const updatePaymentMethod = (
    value: PaymentMethod
  ) => {
    setForm((current) => ({
      ...current,
      paymentMethod: value
    }));
  };

  const updateObservations = (
    value: string
  ) => {
    setForm((current) => ({
      ...current,
      observations: value
    }));
  };

  const handleSubmit = (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit}>
      <fieldset>
        <legend>
          Información del cliente
        </legend>

        <div>
          <label htmlFor="name">
            Nombre
          </label>

          <input
            id="name"
            name="name"
            type="text"
            value={form.customer.name}
            onChange={(event) =>
              updateCustomer(
                "name",
                event.target.value
              )
            }
            required
          />
        </div>

        <div>
          <label htmlFor="phone">
            Teléfono
          </label>

          <input
            id="phone"
            name="phone"
            type="tel"
            value={form.customer.phone}
            onChange={(event) =>
              updateCustomer(
                "phone",
                event.target.value
              )
            }
            required
          />
        </div>
      </fieldset>

      <fieldset>
        <legend>
          Dirección de entrega
        </legend>

        <div>
          <label htmlFor="address">
            Dirección
          </label>

          <input
            id="address"
            name="address"
            type="text"
            value={
              form.deliveryAddress.address
            }
            onChange={(event) =>
              updateAddress(
                "address",
                event.target.value
              )
            }
            required
          />
        </div>

        <div>
          <label htmlFor="tower">
            Torre
          </label>

          <input
            id="tower"
            name="tower"
            type="text"
            value={
              form.deliveryAddress.tower
            }
            onChange={(event) =>
              updateAddress(
                "tower",
                event.target.value
              )
            }
          />
        </div>

        <div>
          <label htmlFor="apartment">
            Apartamento
          </label>

          <input
            id="apartment"
            name="apartment"
            type="text"
            value={
              form.deliveryAddress.apartment
            }
            onChange={(event) =>
              updateAddress(
                "apartment",
                event.target.value
              )
            }
          />
        </div>

        <div>
          <label htmlFor="references">
            Referencias
          </label>

          <textarea
            id="references"
            name="references"
            value={
              form.deliveryAddress
                .references
            }
            onChange={(event) =>
              updateAddress(
                "references",
                event.target.value
              )
            }
          />
        </div>
      </fieldset>

      <fieldset>
        <legend>
          Método de pago
        </legend>

        <label>
          <input
            type="radio"
            name="paymentMethod"
            value="cash"
            checked={
              form.paymentMethod === "cash"
            }
            onChange={() =>
              updatePaymentMethod("cash")
            }
          />

          Efectivo
        </label>

        <label>
          <input
            type="radio"
            name="paymentMethod"
            value="card"
            checked={
              form.paymentMethod === "card"
            }
            onChange={() =>
              updatePaymentMethod("card")
            }
          />

          Tarjeta
        </label>

        <label>
          <input
            type="radio"
            name="paymentMethod"
            value="transfer"
            checked={
              form.paymentMethod ===
              "transfer"
            }
            onChange={() =>
              updatePaymentMethod(
                "transfer"
              )
            }
          />

          Transferencia
        </label>
      </fieldset>

      <fieldset>
        <legend>
          Observaciones
        </legend>

        <textarea
          id="observations"
          name="observations"
          value={form.observations}
          onChange={(event) =>
            updateObservations(
              event.target.value
            )
          }
        />
      </fieldset>

      <button type="submit">
        Confirmar pedido
      </button>
    </form>
  );
}