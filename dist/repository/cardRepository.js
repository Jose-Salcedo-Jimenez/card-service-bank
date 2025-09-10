"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CardRepository = void 0;
const lib_dynamodb_1 = require("@aws-sdk/lib-dynamodb");
const dbClient_1 = require("../config/dbClient");
const uuid_1 = require("uuid");
class CardRepository {
    constructor() {
        this.tableName = "Cards";
    }
    async createCard(userEmail, cardNumber, cardType) {
        await dbClient_1.ddbDocClient.send(new lib_dynamodb_1.PutCommand({
            TableName: this.tableName,
            Item: {
                cardId: (0, uuid_1.v4)(),
                userEmail,
                cardNumber,
                cardType,
                status: "ACTIVE",
                createdAt: new Date().toISOString(),
            },
        }));
    }
}
exports.CardRepository = CardRepository;
