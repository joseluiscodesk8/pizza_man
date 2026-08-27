"use client";

import { useEffect, useRef, useState } from "react";

import type {
  DeliveryAddress,
  StreetLetter,
  StreetType,
} from "../types/checkout.types";

import styles from "@/styles/index.module.scss";

interface AddressBuilderProps {
  initialAddress?: DeliveryAddress;

  onSave: (
    address: DeliveryAddress
  ) => void;

  onCancel: () => void;
}

const STREET_TYPES: StreetType[] = [
  "Calle",
  "Carrera",
  "Diagonal",
  "Transversal",
];

const LETTERS: StreetLetter[] = [
  "",
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "AA",
  "BB",
];

const NUMBERS = Array.from(
  { length: 120 },
  (_, index) => index + 1
);

const defaultAddress: DeliveryAddress = {
  streetType: "Calle",
  streetNumber: 1,
  streetLetter: "",
  isSouth: false,
  numberAfterHash: 1,
  numberAfterHashLetter: "",
  finalNumber: 1,
  buildingName: "",
  tower: "",
  apartment: "",
  references: "",
};

export function AddressBuilder({
  initialAddress,
  onSave,
  onCancel,
}: AddressBuilderProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const firstInputRef = useRef<HTMLSelectElement>(null);

  const [address, setAddress] =
    useState<DeliveryAddress>(
      initialAddress ?? defaultAddress
    );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!dialog.open) {
      dialog.showModal();
      firstInputRef.current?.focus();
    }

    const handleClose = () => onCancel();
    dialog.addEventListener("close", handleClose);

    return () => {
      dialog.removeEventListener("close", handleClose);
    };
  }, [onCancel]);

  const updateAddress = <
    K extends keyof DeliveryAddress
  >(
    field: K,
    value: DeliveryAddress[K]
  ) => {
    setAddress((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleSave = () => {
    onSave(address);
    dialogRef.current?.close();
  };

  const canUseSouth =
    address.streetType === "Calle";

  return (
    <dialog
      ref={dialogRef}
      className={styles.addressBuilderOverlay}
      aria-label="Construir dirección de entrega"
      onCancel={(e) => {
        e.preventDefault();
        onCancel();
      }}
    >
      <div
        className={styles.addressBuilder}
      >
        <legend>
          Construir dirección
        </legend>

      {/* ======================================================
          TIPO DE VÍA
          ====================================================== */}

      <div>
        <label htmlFor="streetType">
          Tipo de vía
        </label>

        <select
          ref={firstInputRef}
          id="streetType"
          value={address.streetType}
          onChange={(event) =>
            updateAddress(
              "streetType",
              event.target
                .value as StreetType
            )
          }
          required
        >
          {STREET_TYPES.map((type) => (
            <option
              key={type}
              value={type}
            >
              {type}
            </option>
          ))}
        </select>
      </div>

      {/* ======================================================
          NÚMERO PRINCIPAL
          ====================================================== */}

      <div>
        <label htmlFor="streetNumber">
          Número
        </label>

        <select
          id="streetNumber"
          value={address.streetNumber}
          onChange={(event) =>
            updateAddress(
              "streetNumber",
              Number(event.target.value)
            )
          }
          required
        >
          {NUMBERS.map((number) => (
            <option
              key={number}
              value={number}
            >
              {number}
            </option>
          ))}
        </select>
      </div>

      {/* ======================================================
          LETRA PRINCIPAL
          ====================================================== */}

      <div>
        <label htmlFor="streetLetter">
          Letra
        </label>

        <select
          id="streetLetter"
          value={address.streetLetter}
          onChange={(event) =>
            updateAddress(
              "streetLetter",
              event.target
                .value as StreetLetter
            )
          }
        >
          {LETTERS.map((letter) => (
            <option
              key={letter || "none"}
              value={letter}
            >
              {letter || "Sin letra"}
            </option>
          ))}
        </select>
      </div>

      {/* ======================================================
          SUR
          ====================================================== */}

      {canUseSouth && (
        <div>
          <label>
            <input
              type="checkbox"
              checked={address.isSouth}
              onChange={(event) =>
                updateAddress(
                  "isSouth",
                  event.target.checked
                )
              }
            />

            Sur
          </label>
        </div>
      )}

      {/* ======================================================
          NÚMERO DESPUÉS DE #
          ====================================================== */}

      <div>
        <label htmlFor="numberAfterHash">
          Número después de #
        </label>

        <select
          id="numberAfterHash"
          value={
            address.numberAfterHash
          }
          onChange={(event) =>
            updateAddress(
              "numberAfterHash",
              Number(event.target.value)
            )
          }
          required
        >
          {NUMBERS.map((number) => (
            <option
              key={number}
              value={number}
            >
              {number}
            </option>
          ))}
        </select>
      </div>

      {/* ======================================================
          LETRA DESPUÉS DE #
          ====================================================== */}

      <div>
        <label htmlFor="numberAfterHashLetter">
          Letra después de #
        </label>

        <select
          id="numberAfterHashLetter"
          value={
            address.numberAfterHashLetter
          }
          onChange={(event) =>
            updateAddress(
              "numberAfterHashLetter",
              event.target
                .value as StreetLetter
            )
          }
        >
          {LETTERS.map((letter) => (
            <option
              key={letter || "none"}
              value={letter}
            >
              {letter || "Sin letra"}
            </option>
          ))}
        </select>
      </div>

      {/* ======================================================
          NÚMERO FINAL
          ====================================================== */}

      <div>
        <label htmlFor="finalNumber">
          Número final
        </label>

        <select
          id="finalNumber"
          value={address.finalNumber}
          onChange={(event) =>
            updateAddress(
              "finalNumber",
              Number(event.target.value)
            )
          }
          required
        >
          {NUMBERS.map((number) => (
            <option
              key={number}
              value={number}
            >
              {number}
            </option>
          ))}
        </select>
      </div>

      {/* ======================================================
          ACCIONES
          ====================================================== */}

      <div className={styles.addressActions}>
        <button
          type="button"
          onClick={onCancel}
        >
          Cancelar
        </button>

        <button
          type="button"
          onClick={handleSave}
        >
          Guardar dirección
        </button>
      </div>
      </div>
    </dialog>
  );
}
