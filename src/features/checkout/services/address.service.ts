import type {
  DeliveryAddress
} from "../../checkout/types/checkout.types";

export class AddressService {
  format(
    address: DeliveryAddress
  ): string {
    const streetLetter =
      address.streetLetter
        ? address.streetLetter
        : "";

    const south =
      address.isSouth
        ? " Sur"
        : "";

    const secondLetter =
      address.numberAfterHashLetter
        ? address.numberAfterHashLetter
        : "";

    const street = [
      `${address.streetType} ${address.streetNumber}${streetLetter}${south}`,
      `# ${address.numberAfterHash}${secondLetter}`,
      `- ${address.finalNumber}`
    ].join(" ");

    return street;
  }
}