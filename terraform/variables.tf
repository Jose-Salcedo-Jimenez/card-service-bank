variable "user_events_queue_name" {
  description = "Nombre de la cola SQS de eventos"
  type        = string
  default     = "user-events-queue"
}

variable "card_lambda_name" {
  description = "Nombre de la Lambda de Card Service"
  type        = string
  default     = "card-service"
}

variable "aws_region" {
  description = "Región de AWS donde se desplegarán los recursos"
  type        = string
  default     = "us-east-1"
}
