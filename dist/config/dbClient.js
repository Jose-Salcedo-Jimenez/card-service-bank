"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ddbDocClient = void 0;
const client_dynamodb_1 = require("@aws-sdk/client-dynamodb");
const lib_dynamodb_1 = require("@aws-sdk/lib-dynamodb");
// Cliente base
const client = new client_dynamodb_1.DynamoDBClient({ region: "us-east-1" });
// Cliente con helper para trabajar con objetos JSON
exports.ddbDocClient = lib_dynamodb_1.DynamoDBDocumentClient.from(client);
