export class WhatsAppUrlService {
  constructor(
    private readonly phoneNumber: string
  ) {}

  generate(message: string): string {
    const encodedMessage =
      encodeURIComponent(message);

    return `https://wa.me/${this.phoneNumber}?text=${encodedMessage}`;
  }
}