import { PutCommand } from "@aws-sdk/lib-dynamodb";
import { ddbDocClient } from "../config/dbClient";
import { v4 } from "uuid";
export class CardRepository {
  tableName = "Cards";

  async createCard(userEmail: string, cardNumber: string, cardType: string) {
    await ddbDocClient.send(
      new PutCommand({
        TableName: this.tableName,
        Item: {
          cardId: v4(),
          userEmail,
          cardNumber,
          cardType,
          status: "ACTIVE",
          createdAt: new Date().toISOString(),
        },
      })
    );
  }
}
