```mermaid
erDiagram
    EMPLOYEES {
    int id PK
    VARCHAR(30) name
    VARCHAR(10) role
    VARCHAR(30) email
    }
    EQUIPMENT {
    int id PK
    int category_id FK
    VARCHAR(30) name
    }
    CATEGORIES {
    int id PK
     VARCHAR(30) category
    }
    BOOKINGS {
    int id PK
    int equipment_id FK
    int employee_id FK
    TIMESTAMPTZ bookedAt
    }
    APPROVALS {
    int id PK
    int booking_id FK
    int employee_id FK
    }
    MAINTENANCE_RECORDS{
    int id PK
    int equipment_id FK
    TIMESTAMPTZ maintenance_duration
    int updatedBy FK
    }

    CATEGORIES ||--o{ EQUIPMENT : "has"
    EMPLOYEES ||--o{ BOOKINGS : "books"
    EQUIPMENT ||--o{ BOOKINGS : "has_bookings"
    EMPLOYEES ||--o{ APPROVALS : "approves"
    BOOKINGS ||--o| APPROVALS : "requires_approval"
    EMPLOYEES ||--o{ MAINTENANCE_RECORDS : "adds_record"
    EQUIPMENT ||--o{ MAINTENANCE_RECORDS : "has_maintenance"
```
