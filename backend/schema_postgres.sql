-- =====================================================
-- AMDOX Certificate Verification System
-- PostgreSQL Schema for Neon.tech
-- =====================================================

CREATE TABLE IF NOT EXISTS admins (
  id         SERIAL PRIMARY KEY,
  name       VARCHAR(100)  NOT NULL,
  email      VARCHAR(150)  NOT NULL UNIQUE,
  password   VARCHAR(255)  NOT NULL,
  role       VARCHAR(20)   NOT NULL DEFAULT 'admin',
  is_active  SMALLINT      NOT NULL DEFAULT 1,
  last_login TIMESTAMP,
  created_at TIMESTAMP     NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS upload_batches (
  id            SERIAL PRIMARY KEY,
  filename      VARCHAR(255) NOT NULL,
  total_records INT          NOT NULL DEFAULT 0,
  success_count INT          NOT NULL DEFAULT 0,
  error_count   INT          NOT NULL DEFAULT 0,
  uploaded_by   INT,
  status        VARCHAR(20)  NOT NULL DEFAULT 'processing',
  errors        TEXT,
  created_at    TIMESTAMP    NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS certificates (
  id             SERIAL PRIMARY KEY,
  certificate_id VARCHAR(60)  NOT NULL UNIQUE,
  student_name   VARCHAR(150) NOT NULL,
  email          VARCHAR(150),
  domain         VARCHAR(120) NOT NULL,
  start_date     DATE         NOT NULL,
  end_date       DATE         NOT NULL,
  duration       VARCHAR(60),
  grade          VARCHAR(30)  NOT NULL DEFAULT 'Excellent',
  issued_by      VARCHAR(100) NOT NULL DEFAULT 'AMDOX Technologies',
  batch_id       INT,
  is_active      SMALLINT     NOT NULL DEFAULT 1,
  download_count INT          NOT NULL DEFAULT 0,
  created_at     TIMESTAMP    NOT NULL DEFAULT NOW(),
  updated_at     TIMESTAMP    NOT NULL DEFAULT NOW()
);

INSERT INTO certificates 
  (certificate_id, student_name, email, domain, start_date, end_date, duration, grade)
VALUES
  ('AMDOX-2024-0001','Rahul Sharma',  'rahul@example.com',  'Web Development',        '2024-01-15','2024-04-15','3 Months','Excellent'),
  ('AMDOX-2024-0002','Priya Singh',   'priya@example.com',  'Data Science',           '2024-02-01','2024-05-01','3 Months','Outstanding'),
  ('AMDOX-2024-0003','Arjun Mehta',   'arjun@example.com',  'Machine Learning',       '2024-03-10','2024-06-10','3 Months','Excellent'),
  ('AMDOX-2024-0004','Sneha Patel',   'sneha@example.com',  'UI/UX Design',           '2024-01-20','2024-03-20','2 Months','Good'),
  ('AMDOX-2024-0005','Vikram Joshi',  'vikram@example.com', 'Cybersecurity',          '2024-04-01','2024-07-01','3 Months','Outstanding'),
  ('AMDOX-2024-0006','Anjali Gupta',  'anjali@example.com', 'Android Development',    '2024-02-15','2024-05-15','3 Months','Excellent'),
  ('AMDOX-2024-0007','Rohan Kumar',   'rohan@example.com',  'Cloud Computing',        '2024-05-01','2024-08-01','3 Months','Good'),
  ('AMDOX-2024-0008','Divya Nair',    'divya@example.com',  'Full Stack Development', '2024-03-01','2024-06-30','4 Months','Outstanding')
ON CONFLICT (certificate_id) DO NOTHING;
