resource "aws_dynamodb_table" "cards" {
  name         = "Cards"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "cardId"

  attribute {
    name = "cardId"
    type = "S"
  }
}
