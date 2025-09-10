output "card_lambda_arn" {
  value = aws_lambda_function.card_service.arn
}

output "user_events_queue_url" {
  value = aws_sqs_queue.user_events_queue.id
}
