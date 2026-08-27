"use client";

import { useState } from "react";

import type {
  CheckoutFormData,
  DeliveryMode,
  PaymentMethod
} from "../types/checkout.types";

import { AddressBuilder } from "./AddressBuilder";

import { AddressService } from "../services/address.service";

import styles from "@/styles/index.module.scss";

interface CheckoutFormProps {
  deliveryMode: DeliveryMode;
  onSubmit: (data: CheckoutFormData) => void;
}

const initialForm: CheckoutFormData = {
  customer: {
    name: "",
    phone: "",
  },

  paymentMethod: "cash",

  observations: "",
};

const addressService =
  new AddressService();

export function CheckoutForm({
  deliveryMode,
  onSubmit
}: CheckoutFormProps) {
  const [form, setForm] =
    useState<CheckoutFormData>(
      initialForm
    );

  const [
    isAddressBuilderOpen,
    setIsAddressBuilderOpen
  ] = useState(false);

  const [hasAddress, setHasAddress] =
    useState(false);

  const [formError, setFormError] =
    useState("");

  // ==========================================================
  // CUSTOMER
  // ==========================================================

  const updateCustomer = (
    field: "name" | "phone",
    value: string
  ) => {
    setForm((current) => ({
      ...current,

      customer: {
        ...current.customer,
        [field]: value,
      },
    }));
  };

  // ==========================================================
  // ADDRESS
  // ==========================================================

  const updateAddress = (
    field:
      | "streetType"
      | "streetNumber"
      | "streetLetter"
      | "isSouth"
      | "numberAfterHash"
      | "numberAfterHashLetter"
      | "finalNumber"
      | "buildingName"
      | "tower"
      | "apartment"
      | "references",
    value: string | number | boolean
  ) => {
    setForm((current) => ({
      ...current,

      deliveryAddress: {
        ...(current.deliveryAddress ?? {
          streetType: "Calle",
          streetNumber: 0,
          streetLetter: "",
          isSouth: false,
          numberAfterHash: 0,
          numberAfterHashLetter: "",
          finalNumber: 0,
          buildingName: "",
          tower: "",
          apartment: "",
          references: "",
        }),
        [field]: value,
      },
    }));
  };

  const handleAddressSave = (
    address: NonNullable<CheckoutFormData["deliveryAddress"]>
  ) => {
    setForm((current) => ({
      ...current,

      deliveryAddress: {
        ...(current.deliveryAddress ?? {
          streetType: "Calle",
          streetNumber: 0,
          streetLetter: "",
          isSouth: false,
          numberAfterHash: 0,
          numberAfterHashLetter: "",
          finalNumber: 0,
          buildingName: "",
          tower: "",
          apartment: "",
          references: "",
        }),
        ...address,
      },
    }));

    setHasAddress(true);
    setIsAddressBuilderOpen(false);
  };

  const handleAddressCancel = () => {
    setIsAddressBuilderOpen(false);
  };

  // ==========================================================
  // PAYMENT
  // ==========================================================

  const updatePaymentMethod = (
    value: PaymentMethod
  ) => {
    setForm((current) => ({
      ...current,

      paymentMethod: value,
    }));
  };

  // ==========================================================
  // OBSERVATIONS
  // ==========================================================

  const updateObservations = (
    value: string
  ) => {
    setForm((current) => ({
      ...current,

      observations: value,
    }));
  };

  // ==========================================================
  // SUBMIT
  // ==========================================================

  const handleSubmit = (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    setFormError("");

    if (deliveryMode === "domicilio") {
      if (!hasAddress) {
        setFormError(
          "Debes agregar una dirección de entrega."
        );

        return;
      }

      if (
        !form.deliveryAddress?.tower.trim()
      ) {
        setFormError(
          "Debes seleccionar una torre."
        );

        return;
      }

      if (
        !form.deliveryAddress?.apartment.trim()
      ) {
        setFormError(
          "Debes ingresar el número de Casa/Apart."
        );

        return;
      }
    }

    if (!form.customer.name.trim()) {
      setFormError(
        "Debes ingresar tu nombre."
      );

      return;
    }

    if (!form.customer.phone.trim()) {
      setFormError(
        "Debes ingresar tu teléfono."
      );

      return;
    }

    onSubmit(form);
  };

  const address =
    form.deliveryAddress ?? {
      streetType: "Calle" as const,
      streetNumber: 0,
      streetLetter: "" as const,
      isSouth: false,
      numberAfterHash: 0,
      numberAfterHashLetter: "" as const,
      finalNumber: 0,
      buildingName: "",
      tower: "",
      apartment: "",
      references: "",
    };

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit}
    >
      <div
        role="alert"
        aria-live="assertive"
        className="sr-only"
      >
        {formError}
      </div>
      {/* ======================================================
          INFORMACIÓN DEL CLIENTE
          ====================================================== */}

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

      {/* ======================================================
          DIRECCIÓN DE ENTREGA (solo domicilio)
          ====================================================== */}

      {deliveryMode === "domicilio" && (
        <fieldset>
          <legend>
            Dirección de entrega
          </legend>

          <div className={styles.addressField}>
            <span>Dirección *</span>

            {!hasAddress ? (
              <button
                type="button"
                onClick={() =>
                  setIsAddressBuilderOpen(true)
                }
              >
                + Agregar dirección
              </button>
            ) : (
              <div className={styles.addressPreview}>
                <p>
                  {addressService.format(
                    address
                  )}
                </p>

                <button
                  type="button"
                  onClick={() =>
                    setIsAddressBuilderOpen(true)
                  }
                >
                  Modificar dirección
                </button>
              </div>
            )}
          </div>

          <div>
            <label htmlFor="tower">
              Torre *
            </label>

            <select
              id="tower"
              name="tower"
              value={
                address.tower
              }
              onChange={(event) =>
                updateAddress(
                  "tower",
                  event.target.value
                )
              }
              required
            >
              <option value="">
                Selecciona una torre
              </option>

              <option value="torre unica">
                Torre única
              </option>

              <option value="1">
                Torre 1
              </option>

              <option value="2">
                Torre 2
              </option>

              <option value="3">
                Torre 3
              </option>

              <option value="4">
                Torre 4
              </option>

              <option value="5">
                Torre 5
              </option>

              <option value="6">
                Torre 6
              </option>
            </select>
          </div>

          <div>
            <label htmlFor="buildingName">
              Nombre del edificio
            </label>

            <input
              id="buildingName"
              name="buildingName"
              type="text"
              placeholder="Edificio 6 Sur"
              value={
                address.buildingName
              }
              onChange={(event) =>
                updateAddress(
                  "buildingName",
                  event.target.value
                )
              }
            />
          </div>

          <div>
            <label htmlFor="apartment">
              Casa/Apart *
            </label>

            <input
              id="apartment"
              name="apartment"
              type="text"
              required
              value={
                address.apartment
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
              placeholder="Pega aquí tu link de Google Maps si tu dirección no aparece en los maps"
              value={
                address.references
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
      )}

      {/* ======================================================
          ADDRESS BUILDER
          ====================================================== */}

      {isAddressBuilderOpen && (
        <AddressBuilder
          initialAddress={
            hasAddress
              ? address
              : undefined
          }
          onSave={handleAddressSave}
          onCancel={handleAddressCancel}
        />
      )}

      {/* ======================================================
          MÉTODO DE PAGO
          ====================================================== */}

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

      {/* ======================================================
          OBSERVACIONES
          ====================================================== */}

      <fieldset>
        <legend>
          Observaciones
        </legend>

        <label htmlFor="observations">
          Observaciones
        </label>

        <textarea
          id="observations"
          name="observations"
          placeholder={
            form.paymentMethod === "cash"
              ? "Necesito cambio para un billete de 50"
              : ""
          }
          value={form.observations}
          onChange={(event) =>
            updateObservations(
              event.target.value
            )
          }
        />
      </fieldset>

      {/* ======================================================
          SUBMIT
          ====================================================== */}

      <button
        className={styles.submitButton}
        type="submit"
      >
        Confirmar pedido
      </button>
    </form>
  );
}
