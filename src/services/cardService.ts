import { CardRepository } from "../repository/cardRepository";
import { sendCardActivatedEvent } from "../events/cardEvents";

const cardRepo = new CardRepository();

function generateCardNumber(): string {
  // 16 dígitos aleatorios
  return Array.from({ length: 16 }, () => Math.floor(Math.random() * 10)).join("");
}

export async function createCardForUser(userEmail: string) {
  const cardNumber = generateCardNumber();
  const cardType = "Debit";

  // 1️⃣ Guardar tarjeta en DB
  await cardRepo.createCard(userEmail, cardNumber, cardType);

  // 2️⃣ Enviar evento SQS
  await sendCardActivatedEvent(userEmail, cardNumber, cardType);

  return { cardNumber, cardType };
}
