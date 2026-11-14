CREATE TYPE user_role AS ENUM (
    'STUDENT',
    'SSG_OFFICER',
    'ADMIN'
);

CREATE TABLE users (
    id VARCHAR(11) PRIMARY KEY,
    password_hash TEXT NOT NULL,
    role user_role NOT NULL DEFAULT 'STUDENT',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE academic_periods (
    id SERIAL PRIMARY KEY,

    academic_year VARCHAR(9) NOT NULL,
    semester INTEGER NOT NULL,

    start_date DATE NOT NULL,
    end_date DATE NOT NULL,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT chk_academic_semester
        CHECK (semester IN (1, 2)),

    CONSTRAINT chk_academic_dates
        CHECK (end_date >= start_date),

    CONSTRAINT uq_academic_period
        UNIQUE (academic_year, semester)
);

CREATE TABLE events (
    id SERIAL PRIMARY KEY,

    academic_period_id INTEGER NOT NULL,
    
    name VARCHAR(255) NOT NULL,
    location VARCHAR(255) NOT NULL,

    start_date DATE NOT NULL,
    end_date DATE NOT NULL,

    start_time TIME(0) NOT NULL,
    end_time TIME(0) NOT NULL,

    fine NUMERIC(10, 2) NOT NULL DEFAULT 0,

    morning_in TIME(0),
    morning_out TIME(0),
    afternoon_in TIME(0),
    afternoon_out TIME(0),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_event_academic_period
        FOREIGN KEY (academic_period_id)
        REFERENCES academic_periods(id)
        ON UPDATE CASCADE
        ON DELETE CASCADE,

    CONSTRAINT chk_event_dates
        CHECK (end_date >= start_date),

    CONSTRAINT chk_event_times
        CHECK (end_time > start_time),

    CONSTRAINT chk_event_fine
        CHECK (fine >= 0)
);

CREATE TABLE departments (
    id SERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    code VARCHAR(20) UNIQUE NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE courses (
    id SERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    code VARCHAR(20) UNIQUE NOT NULL,
    department_id INTEGER NOT NULL,

    CONSTRAINT fk_courses_department
        FOREIGN KEY (department_id)
        REFERENCES departments(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);

CREATE TABLE sections (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    year_level INTEGER NOT NULL,
    course_id INTEGER NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_sections_course
        FOREIGN KEY (course_id)
        REFERENCES courses(id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE,

    CONSTRAINT chk_sections_year_level
        CHECK (year_level BETWEEN 1 AND 6),

    CONSTRAINT uq_sections
        UNIQUE (name, year_level, course_id)
);

CREATE TABLE students (
    id VARCHAR(11) PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    section_id INTEGER NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_students_user
        FOREIGN KEY (id)
        REFERENCES users(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    CONSTRAINT fk_students_section
        FOREIGN KEY (section_id)
        REFERENCES sections(id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE
);

CREATE TABLE face_embeddings (
    id SERIAL PRIMARY KEY,
    student_id VARCHAR(11) NOT NULL,
    embedding JSONB NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_face_embeddings_student
        FOREIGN KEY (student_id)
        REFERENCES students(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);

CREATE TABLE flag_ceremony_dates (
    id SERIAL PRIMARY KEY,

    academic_period_id INTEGER NOT NULL,
    ceremony_date DATE NOT NULL,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_ceremony_academic_period
        FOREIGN KEY (academic_period_id)
        REFERENCES academic_periods(id)
        ON DELETE CASCADE,

    CONSTRAINT uq_ceremony_date
        UNIQUE (academic_period_id, ceremony_date),

    CONSTRAINT uq_ceremony_id_date
        UNIQUE (id, ceremony_date)
);

CREATE TYPE flag_ceremony_frequency AS ENUM (
    'WEEKLY',
    'MONTHLY'
);

CREATE TABLE flag_ceremony_assignments (
    id SERIAL PRIMARY KEY,

    academic_period_id INTEGER NOT NULL,
    section_id INTEGER NOT NULL,

    frequency flag_ceremony_frequency NOT NULL,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_assignment_academic_period
        FOREIGN KEY (academic_period_id)
        REFERENCES academic_periods(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_assignment_section
        FOREIGN KEY (section_id)
        REFERENCES sections(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    CONSTRAINT uq_section_assignment
        UNIQUE (academic_period_id, section_id)
);

CREATE TYPE stamping_type AS ENUM (
    'EVENT',
    'FLAG_CEREMONY'
);

CREATE TABLE stamping_records (
    id SERIAL PRIMARY KEY,

    student_id VARCHAR(11) NOT NULL,
    stamping_type stamping_type NOT NULL,

    event_id INTEGER,
    ceremony_date_id INTEGER,

    stamp_date DATE NOT NULL,

    morning_in TIME(0),
    morning_out TIME(0),

    afternoon_in TIME(0),
    afternoon_out TIME(0),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_stamping_student
        FOREIGN KEY (student_id)
        REFERENCES students(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_stamping_event
        FOREIGN KEY (event_id)
        REFERENCES events(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_stamping_ceremony_date
        FOREIGN KEY (ceremony_date_id, stamp_date)
        REFERENCES flag_ceremony_dates(id, ceremony_date)
        ON DELETE CASCADE,

    CONSTRAINT chk_stamping_reference
        CHECK (
            (
                stamping_type = 'EVENT'
                AND event_id IS NOT NULL
                AND ceremony_date_id IS NULL
            )
            OR
            (
                stamping_type = 'FLAG_CEREMONY'
                AND ceremony_date_id IS NOT NULL
                AND event_id IS NULL
            )
        ),

    CONSTRAINT uq_event_stamping
        UNIQUE (student_id, event_id, stamp_date),

    CONSTRAINT uq_flag_stamping
        UNIQUE (student_id, ceremony_date_id)
);

CREATE TYPE payment_status AS ENUM (
    'UNPAID',
    'PAID'
);

CREATE TYPE payment_method AS ENUM (
    'CASH',
    'GCASH'
);

CREATE TABLE student_fines (
    id SERIAL PRIMARY KEY,
    student_id VARCHAR(11) NOT NULL,
    source_type stamping_type NOT NULL,
    event_id INTEGER,
    ceremony_date_id INTEGER,
    fine_date DATE NOT NULL,
    amount NUMERIC(10, 2) NOT NULL,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_student_fines_student
        FOREIGN KEY (student_id)
        REFERENCES students(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_student_fines_event
        FOREIGN KEY (event_id)
        REFERENCES events(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_student_fines_ceremony
        FOREIGN KEY (ceremony_date_id, fine_date)
        REFERENCES flag_ceremony_dates(id, ceremony_date)
        ON DELETE CASCADE,

    CONSTRAINT chk_student_fine_amount
        CHECK (amount > 0),

    CONSTRAINT chk_student_fine_source
        CHECK (
            (
                source_type = 'EVENT'
                AND event_id IS NOT NULL
                AND ceremony_date_id IS NULL
            )
            OR
            (
                source_type = 'FLAG_CEREMONY'
                AND ceremony_date_id IS NOT NULL
                AND event_id IS NULL
            )
        )
);

CREATE UNIQUE INDEX uq_student_fines_flag_ceremony
ON student_fines (student_id, ceremony_date_id)
WHERE source_type = 'FLAG_CEREMONY';

CREATE UNIQUE INDEX uq_student_fines_event
ON student_fines (student_id, event_id, fine_date)
WHERE source_type = 'EVENT';

CREATE TABLE payments (
    id SERIAL PRIMARY KEY,
    student_id VARCHAR(11) NOT NULL,
    amount NUMERIC(10, 2) NOT NULL,
    payment_method payment_method NOT NULL,
    reference_number VARCHAR(100),
    status payment_status NOT NULL DEFAULT 'UNPAID',
    paid_at TIMESTAMPTZ,
    verified_at TIMESTAMPTZ,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_payments_student
        FOREIGN KEY (student_id)
        REFERENCES students(id)
        ON DELETE CASCADE,

    CONSTRAINT chk_payment_amount
        CHECK (amount > 0)
);

CREATE TABLE ssg_officers (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    student_id VARCHAR(11) NOT NULL UNIQUE REFERENCES users(id),
    department_id INT NOT NULL REFERENCES departments(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =========================================
-- 5. INDEXES
-- =========================================

CREATE INDEX idx_flag_dates_period
    ON flag_ceremony_dates(academic_period_id);

CREATE INDEX idx_flag_assignments_section
    ON flag_ceremony_assignments(section_id);

CREATE INDEX idx_stamping_student
    ON stamping_records(student_id);

CREATE INDEX idx_stamping_event
    ON stamping_records(event_id);

CREATE INDEX idx_stamping_ceremony
    ON stamping_records(ceremony_date_id);
