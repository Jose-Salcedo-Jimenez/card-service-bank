import { SQSEvent, SQSHandler } from "aws-lambda";
import { createCardForUser } from "../services/cardService"; 

export const userCreatedHandler: SQSHandler = async (event: SQSEvent) => {
  for (const record of event.Records) {
    try {
      // El mensaje de SQS viene en record.body
      const body = JSON.parse(record.body);

      // Si el mensaje es de tipo user-created
      if (body.eventType === "UserRegistered") {
        const userId = body.userId;

        // Llamamos al servicio para crear tarjeta de débito
        await createCardForUser(userId);
      }
    } catch (err) {
      console.error("Error procesando evento de usuario:", err);
      // ⚠️ Importante: si no lanzas error, el mensaje se da por procesado
      throw err;
    }
  }
};
