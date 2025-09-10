import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";

// Cliente base
const client = new DynamoDBClient({ region: "us-east-1" });

// Cliente con helper para trabajar con objetos JSON
export const ddbDocClient = DynamoDBDocumentClient.from(client);
