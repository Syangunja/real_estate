# Database Setup

This project uses native PostgreSQL with the `pg` library (node-postgres).

## Prerequisites

- PostgreSQL installed and running
- Database created

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment:**
   Create a `.env` file in the backend directory with:
   ```
   DATABASE_URL=postgresql://username:password@localhost:5432/your_database_name
   JWT_SECRET=your_secret_key
   PORT=3000
   NODE_ENV=development
   ```

3. **Create database tables:**
   Run the schema SQL file against your PostgreSQL database:
   ```bash
   psql -U username -d your_database_name -f src/database/schema.sql
   ```

   Or use pgAdmin/any PostgreSQL client to execute `src/database/schema.sql`.

4. **Seed the database (optional):**
   ```bash
   npm run db:seed
   ```

## Database Schema

### Users Table
| Column     | Type      | Constraints                |
|------------|-----------|----------------------------|
| id         | UUID      | PRIMARY KEY, DEFAULT uuid  |
| email      | VARCHAR   | UNIQUE, NOT NULL           |
| password   | VARCHAR   | NOT NULL                   |
| name       | VARCHAR   | NOT NULL                   |
| role       | VARCHAR   | DEFAULT 'buyer'            |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP  |
| updated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP  |

### Favourites Table
| Column      | Type      | Constraints                |
|-------------|-----------|----------------------------|
| id          | UUID      | PRIMARY KEY, DEFAULT uuid  |
| user_id     | UUID      | FK -> users(id), CASCADE   |
| property_id | VARCHAR   | NOT NULL                   |
| created_at  | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP  |

- Unique constraint on (user_id, property_id)
- Index on user_id for faster lookups
