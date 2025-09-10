"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userCreatedHandler = void 0;
const cardService_1 = require("../services/cardService");
const userCreatedHandler = async (event) => {
    for (const record of event.Records) {
        try {
            // El mensaje de SQS viene en record.body
            const body = JSON.parse(record.body);
            // Si el mensaje es de tipo user-created
            if (body.eventType === "UserRegistered") {
                const userId = body.userId;
                // Llamamos al servicio para crear tarjeta de débito
                await (0, cardService_1.createCardForUser)(userId);
            }
        }
        catch (err) {
            console.error("Error procesando evento de usuario:", err);
            // ⚠️ Importante: si no lanzas error, el mensaje se da por procesado
            throw err;
        }
    }
};
exports.userCreatedHandler = userCreatedHandler;
