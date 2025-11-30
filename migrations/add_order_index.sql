-- Add order_index column to experiences table
ALTER TABLE experiences ADD COLUMN IF NOT EXISTS order_index INTEGER DEFAULT 0;

-- Update existing records to have an order based on creation date
WITH ordered_rows AS (
  SELECT id, ROW_NUMBER() OVER (ORDER BY created_at DESC) - 1 as new_order
  FROM experiences
)
UPDATE experiences
SET order_index = ordered_rows.new_order
FROM ordered_rows
WHERE experiences.id = ordered_rows.id;
