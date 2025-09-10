"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sqsClient = void 0;
const client_sqs_1 = require("@aws-sdk/client-sqs");
exports.sqsClient = new client_sqs_1.SQSClient({ region: "us-east-1" });
