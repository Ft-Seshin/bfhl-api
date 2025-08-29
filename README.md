# BFHL REST API

A REST API built with Node.js that processes arrays and returns categorized data including even/odd numbers, alphabets, special characters, and more.

## Features

- **POST /bfhl** endpoint for processing arrays
- Categorizes input data into different types
- Returns comprehensive response with all required fields
- Handles errors gracefully
- CORS enabled for cross-origin requests

## API Endpoint

**Method:** POST  
**Route:** `/bfhl`  
**Status Code:** 200 (success)

### Request Format

```json
{
  "data": ["a", "1", "334", "4", "R", "$"]
}
```

### Response Format

```json
{
  "is_success": true,
  "user_id": "seshinkarthiga_29082024",
  "email": "seshinkarthiga@xyz.com",
  "roll_number": "ABCD123",
  "odd_numbers": ["1"],
  "even_numbers": ["334", "4"],
  "alphabets": ["A", "R"],
  "special_characters": ["$"],
  "sum": "339",
  "concat_string": "Ra"
}
```

## Response Fields

1. **is_success**: Boolean indicating operation status
2. **user_id**: Generated in format `{full_name_ddmmyyyy}`
3. **email**: User email address
4. **roll_number**: College roll number
5. **odd_numbers**: Array of odd numbers (as strings)
6. **even_numbers**: Array of even numbers (as strings)
7. **alphabets**: Array of alphabets converted to uppercase
8. **special_characters**: Array of special characters
9. **sum**: Sum of all numbers (as string)
10. **concat_string**: Concatenated alphabets in reverse order with alternating caps

## Installation & Setup

### Prerequisites

- Node.js (version 14 or higher)
- npm

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd bfhl-api
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create environment file:
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. Start the server:
   ```bash
   npm start
   ```

   For development with auto-reload:
   ```bash
   npm run dev
   ```

## Local Development

The API will be available at:
- **Local:** http://localhost:3000
- **API Endpoint:** http://localhost:3000/bfhl

## Testing

You can test the API using tools like:
- Postman
- cURL
- Thunder Client (VS Code extension)

### Example cURL Request

```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"data": ["a", "1", "334", "4", "R", "$"]}'
```

## Deployment

This API can be deployed to various platforms:

- **Vercel**: Great for serverless deployment
- **Railway**: Easy deployment with automatic scaling
- **Render**: Simple deployment with free tier
- **Heroku**: Traditional hosting platform

### Environment Variables

- `PORT`: Server port (default: 3000)
- `NODE_ENV`: Environment (development/production)

## Error Handling

The API includes comprehensive error handling:
- Input validation
- Try-catch blocks for all operations
- Proper HTTP status codes
- Descriptive error messages

## License

ISC License

## Author

Seshinkarthiga 