```markdown
# Database Schema

## Overview
This document outlines the PostgreSQL database schema for the Intelligent Notepad application, hosted on Supabase. The design emphasizes data integrity, user isolation via RLS, and extensibility for AI-powered features.

## Tables

### Table: `notes`
Stores the core note entities for all users.

| Field | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `uuid` | `PRIMARY KEY DEFAULT gen_random_uuid()` | Unique identifier for the note. |
| `user_id` | `uuid` | `NOT NULL` | Foreign key to the Supabase `auth.users` table. Identifies the owner. |
| `title` | `text` | | The title of the note. Can be NULL. |
| `content` | `text` | | The main body content of the note (Markdown supported). |
| `summary` | `text` | | AI-generated summary of the content. Updated asynchronously. |
| `status` | `text` | `DRAFT 'draft'` | Defines the note's state. Values: `'draft'`, `'active'`, `'archived'`. |
| `word_count` | `integer` | `DEFAULT 0` | Automatically calculated word count of the `content`. |
| `ai_metadata` | `jsonb` | | Flexible field for AI-generated data (e.g., `{ "sentiment": "positive", "keyTopics": ["AI", "Design"] }`). |
| `created_at` | `timestamptz` | `DEFAULT NOW()` | Creation timestamp. |
| `updated_at` | `timestamptz` | `DEFAULT NOW()` | Last update timestamp. Automatically updated. |
| `synced` | `boolean` | `DEFAULT true` | Flag for offline sync tracking. `false` if pending sync. |
| `deleted` | `boolean` | `DEFAULT false` | Soft-delete flag. |

**Indexes:**
- `CREATE INDEX idx_notes_user_id ON notes(user_id);`
- `CREATE INDEX idx_notes_created_at ON notes(created_at DESC);`
- `CREATE INDEX idx_notes_ai_metadata ON notes USING GIN(ai_metadata);` (For advanced querying)

**RLS Policies:**
- `ALTER TABLE notes ENABLE ROW LEVEL SECURITY;`
- `CREATE POLICY "Users can only manage their own notes" ON notes FOR ALL USING (auth.uid() = user_id);`

---

### Table: `tags`
Stores user-defined tags for categorizing notes.

| Field | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `uuid` | `PRIMARY KEY DEFAULT gen_random_uuid()` | Unique identifier for the tag. |
| `user_id` | `uuid` | `NOT NULL` | Foreign key to the owner. |
| `name` | `text` | `NOT NULL` | The label of the tag (e.g., "Research", "Ideas"). |
| `color` | `text` | | Optional HEX color code for UI display (e.g., "#3b82f6"). |
| `created_at` | `timestamptz` | `DEFAULT NOW()` | Creation timestamp. |

**Indexes:**
- `CREATE UNIQUE INDEX idx_tags_user_id_name ON tags(user_id, LOWER(name));` (Ensures unique tag names per user, case-insensitive)

**RLS Policies:**
- `CREATE POLICY "Users can only manage their own tags" ON tags FOR ALL USING (auth.uid() = user_id);`

---

### Table: `note_tags`
Join table for the many-to-many relationship between notes and tags.

| Field | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `uuid` | `PRIMARY KEY DEFAULT gen_random_uuid()` | Unique identifier for the relationship. |
| `note_id` | `uuid` | `NOT NULL REFERENCES notes(id) ON DELETE CASCADE` | Foreign key to a note. |
| `tag_id` | `uuid` | `NOT NULL REFERENCES tags(id) ON DELETE CASCADE` | Foreign key to a tag. |
| `created_at` | `timestamptz` | `DEFAULT NOW()` | Timestamp when the tag was applied to the note. |

**Indexes:**
- `CREATE UNIQUE INDEX idx_note_tags_note_id_tag_id ON note_tags(note_id, tag_id);` (Prevents duplicate tag assignments)
- `CREATE INDEX idx_note_tags_tag_id ON note_tags(tag_id);` (For finding all notes with a specific tag)

**RLS Policies:**
- `CREATE POLICY "Users can only manage their own note_tags" ON note_tags FOR ALL USING (EXISTS (SELECT 1 FROM notes WHERE notes.id = note_tags.note_id AND notes.user_id = auth.uid()));`

## Entity-Relationship Diagram (Mermaid)

```mermaid
erDiagram
    auth_users ||--o{ notes : owns
    auth_users ||--o{ tags : owns
    notes ||--o{ note_tags : has
    tags ||--o{ note_tags : has

    notes {
        uuid id PK
        uuid user_id FK
        text title
        text content
        text summary
        text status
        integer word_count
        jsonb ai_metadata
        timestamptz created_at
        timestamptz updated_at
        boolean synced
        boolean deleted
    }

    tags {
        uuid id PK
        uuid user_id FK
        text name
        text color
        timestamptz created_at
    }

    note_tags {
        uuid id PK
        uuid note_id FK
        uuid tag_id FK
        timestamptz created_at
    }
```