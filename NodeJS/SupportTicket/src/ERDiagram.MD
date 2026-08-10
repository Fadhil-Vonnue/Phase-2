```mermaid
erDiagram
    USER {
        int id PK
        string name
    }
    CUSTOMER {
        int id PK
        string name
    }
    CATEGORY {
        int id PK
        string category
    }
    TICKET {
        int id PK
        string title
        string description
        string priority
        string status
        int customerId FK
        int categoryId FK
    }
    COMMENT {
        int id PK
        string text
        int ticketId FK
    }
    ASSIGNMENT {
        int ticketId FK
        int userId FK
    }
    STATUS_HISTORY {
        int id PK
        int ticketId FK
        string currentStatus
        string previousStatus
        int updatedBy FK
    }

    CUSTOMER ||--o{ TICKET : "raises"
    TICKET ||--o{ COMMENT : "contains"
    CATEGORY ||--o{ TICKET : "classifies"
    TICKET ||--o{ ASSIGNMENT : "assigned_to"
    USER ||--o{ ASSIGNMENT : "works_on"
    USER ||--o{ STATUS_HISTORY : "updates"
    TICKET ||--o{ STATUS_HISTORY : "tracks_changes"

```
