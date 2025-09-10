import { SendMessageCommand } from "@aws-sdk/client-sqs";
import { sqsClient } from "../config/sqsClient";

const USER_EVENTS_QUEUE = process.env.USER_EVENTS_QUEUE || "";

export async function sendCardActivatedEvent(email: string, cardNumber: string, cardType: string) {
  const event = {
    type: "CardActivated",
    timestamp: new Date().toISOString(),
    payload: { email, cardNumber, cardType },
  };

  const command = new SendMessageCommand({
    QueueUrl: USER_EVENTS_QUEUE,
    MessageBody: JSON.stringify(event),
  });

  await sqsClient.send(command);
}
