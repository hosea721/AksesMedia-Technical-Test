CREATE TABLE employees (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE attendance (
    id SERIAL PRIMARY KEY,
    employee_id INT NOT NULL,
    date DATE NOT NULL,
    time_in TIME,
    time_out TIME,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_employee
      FOREIGN KEY (employee_id)
      REFERENCES employees(id)
      ON DELETE CASCADE,

    CONSTRAINT unique_attendance UNIQUE (employee_id, date)
);
INSERT INTO employees (name, email)
VALUES 
('Andi Wijaya', 'andi.wijaya@email.com'),
('Siti Rahma', 'siti.rahma@email.com'),
('Rudi Hartono', 'rudi.hartono@email.com'),
('Dewi Lestari', 'dewi.lestari@email.com');