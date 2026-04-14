-- Insert sample users
INSERT INTO users (name, email, password, role) VALUES
('Admin User', 'admin@quanly.com', 'password123', 'admin'),
('Trần Hùng', 'hung@example.com', 'password123', 'user'),
('Võ Minh', 'minh@example.com', 'password123', 'user'),
('Lê Phương', 'phuong@example.com', 'password123', 'user'),
('Nguyễn Kiên', 'kien@example.com', 'password123', 'user')
ON CONFLICT (email) DO NOTHING;

-- Insert sample categories
INSERT INTO categories (name, description) VALUES
('Electronics', 'Thiết bị điện tử'),
('Fashion', 'Thời trang và phụ kiện'),
('Home & Garden', 'Nhà cửa và vườn'),
('Sports', 'Thể thao và giải trí')
ON CONFLICT (name) DO NOTHING;

-- Insert sample orders
INSERT INTO orders (user_id, total, status) VALUES
(2, 899.99, 'pending'),
(3, 1299.99, 'processing'),
(4, 549.99, 'shipped'),
(5, 2099.99, 'delivered'),
(2, 749.99, 'pending')
ON CONFLICT DO NOTHING;

-- Insert sample inventory
INSERT INTO inventory (product_id, warehouse, quantity, reserved) VALUES
(1, 'Kho A', 50, 10),
(2, 'Kho A', 30, 5),
(1, 'Kho B', 25, 5),
(2, 'Kho B', 40, 8),
(3, 'Kho A', 100, 20),
(3, 'Kho C', 60, 10)
ON CONFLICT DO NOTHING;

-- Insert sample promotions
INSERT INTO promotions (code, type, value, expiry_date, uses_limit) VALUES
('SAVE20', 'Percentage', 20.00, '2026-05-14', 200),
('SUMMER50', 'Fixed', 50.00, '2026-06-30', 500),
('FREESHIP', 'Shipping', 0.00, '2026-05-30', NULL)
ON CONFLICT (code) DO NOTHING;

-- Insert sample transactions
INSERT INTO transactions (type, description, amount) VALUES
('income', 'Sales from order #1', 899.99),
('income', 'Sales from order #2', 1299.99),
('income', 'Sales from order #3', 549.99),
('expense', 'Purchase inventory', -500.00),
('expense', 'Operational costs', -150.00)
ON CONFLICT DO NOTHING;

SELECT 'Seed data inserted successfully!' as result;
