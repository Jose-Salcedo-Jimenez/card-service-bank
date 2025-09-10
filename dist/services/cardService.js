"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createCardForUser = createCardForUser;
const cardRepository_1 = require("../repository/cardRepository");
const cardEvents_1 = require("../events/cardEvents");
const cardRepo = new cardRepository_1.CardRepository();
function generateCardNumber() {
    // 16 dígitos aleatorios
    return Array.from({ length: 16 }, () => Math.floor(Math.random() * 10)).join("");
}
async function createCardForUser(userEmail) {
    const cardNumber = generateCardNumber();
    const cardType = "Debit";
    // 1️⃣ Guardar tarjeta en DB
    await cardRepo.createCard(userEmail, cardNumber, cardType);
    // 2️⃣ Enviar evento SQS
    await (0, cardEvents_1.sendCardActivatedEvent)(userEmail, cardNumber, cardType);
    return { cardNumber, cardType };
}
