# SQS Queue
resource "aws_sqs_queue" "user_events_queue" {
  name = var.user_events_queue_name
}

# IAM Role para Lambda
resource "aws_iam_role" "lambda_exec_role" {
  name = "${var.card_lambda_name}-role"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Action    = "sts:AssumeRole"
      Effect    = "Allow"
      Principal = { Service = "lambda.amazonaws.com" }
    }]
  })
}


# IAM Policy Attachment
resource "aws_iam_role_policy_attachment" "lambda_basic_execution" {
  role       = aws_iam_role.lambda_exec_role.name
  policy_arn = "arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole"
}




# Lambda Function
resource "aws_lambda_function" "card_service" {
  function_name = var.card_lambda_name
  role          = aws_iam_role.lambda_exec_role.arn
  runtime       = "nodejs20.x"
  handler       = "handlers/cardHandler.handler"

  filename         = "${path.module}/../dist/card-service.zip"
  source_code_hash = filebase64sha256("${path.module}/../dist/card-service.zip")

  environment {
    variables = {
      USER_EVENTS_QUEUE = aws_sqs_queue.user_events_queue.id
    }
  }
}

# Data source para obtener account ID
data "aws_caller_identity" "current" {}

# IAM Policy para DynamoDB
resource "aws_iam_policy" "card_dynamodb_policy" {
  name        = "${var.card_lambda_name}-dynamodb-policy"
  description = "Permite a la Lambda Card escribir en la tabla Cards"

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect = "Allow"
        Action = [
         "dynamodb:PutItem",
        "dynamodb:GetItem",
        "dynamodb:UpdateItem",
        "dynamodb:DeleteItem",
        "dynamodb:Query",
        "dynamodb:Scan"
        ]
      "Resource": "arn:aws:dynamodb:us-east-1:246686373977:table/Cards"
      }
    ]
  })
}


# Permitir que Lambda envíe mensajes a SQS
resource "aws_lambda_permission" "allow_sqs_invoke" {
  statement_id  = "AllowExecutionFromSQS"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.card_service.function_name
  principal     = "sqs.amazonaws.com"
}
