INSERT INTO departments (name, code) VALUES
    ('College of Information Technology Education', 'CITE'),
    ('College of Teacher Education', 'CTE'),
    ('College of Hospitality and Tourism Management', 'CHTM'),
    ('College of Criminology Justice Education', 'CCJE');

INSERT INTO courses (name, code, department_id) VALUES

    -- CITE
    ('Bachelor of Science in Information Technology', 'BSIT',
        (SELECT id FROM departments WHERE code = 'CITE')),

    -- CTE
    ('Bachelor of Science in Elementary Education', 'BEED',
        (SELECT id FROM departments WHERE code = 'CTE')),

    ('Bachelor of Science in Secondary Education Major in English', 'BSED-ENG',
        (SELECT id FROM departments WHERE code = 'CTE')),

    ('Bachelor of Science in Secondary Education Major in Mathematics', 'BSED-MATH',
        (SELECT id FROM departments WHERE code = 'CTE')),

    -- CHTM
    ('Bachelor of Science in Hospitality Management', 'BSHM',
        (SELECT id FROM departments WHERE code = 'CHTM')),

    ('Bachelor of Science in Tourism Management', 'BSTM',
        (SELECT id FROM departments WHERE code = 'CHTM')),

    -- CCJE
    ('Bachelor of Science in Criminology', 'BSCRIM',
        (SELECT id FROM departments WHERE code = 'CCJE'));

-- IT
INSERT INTO sections (name, year_level, course_id)VALUES
    ('JAVA', 1, 1),
    ('C++', 1, 1),
    ('RUBY', 1, 1),
    ('PYTHON', 1, 1),
    ('KOTLIN', 1, 1),
    ('PHP', 1, 1),
    ('JAVASCRIPT', 1, 1),
    ('RUST', 1, 1),

    ('ANDROID', 2, 1),
    ('IOS', 2, 1),
    ('LINUX', 2, 1),
    ('SOLARIS', 2, 1),
    ('TIZEN', 2, 1),
    ('UNIX', 2, 1),
    ('WINDOWS', 2, 1),

    ('MYSQL', 3, 1),
    ('FIREBASE', 3, 1),
    ('ORACLE', 3, 1),
    ('SQLITE', 3, 1),
    ('IBMDB', 3, 1),
    ('SUPABASE', 3, 1),

    ('ANGULAR', 4, 1),
    ('LARAVEL', 4, 1),
    ('DJANGO', 4, 1),
    ('FLUTTER', 4, 1),
    ('SYMFONY', 4, 1);

-- HM
INSERT INTO sections (name, year_level, course_id) VALUES
    ('HENANN', 1, 5),
    ('IVY WALL', 1, 5),
    ('BE GRAND', 1, 5),
    ('BELLEVUE', 1, 5),
    ('BLUEWATER', 1, 5),
    ('MITHI', 1, 5),
    ('OCEANICA', 1, 5),
    ('ESKAYA', 1, 5),
    ('BOHOL BEACH CLUB', 1, 5),
    ('SOLEDAD SUITES', 1, 5),
    ('DONATELA', 1, 5),
    ('KEW HOTEL', 1, 5),
    ('METRO CENTRE', 1, 5),

    ('RADISSON BLU', 2, 5),
    ('CROWN REGENCY', 2, 5),
    ('WATERFRONT', 2, 5),
    ('SHANGRI-LA', 2, 5),
    ('JPARK', 2, 5),
    ('NUSTAR', 2, 5),
    ('SEDA', 2, 5),
    ('MEZZO', 2, 5),
    ('BAI HOTEL', 2, 5),
    ('BAYFRONT', 2, 5),
    ('PARKLANE', 2, 5),
    ('SARROSA HOTEL', 2, 5),

    ('OKADA', 3, 5),
    ('GRAND HYATT', 3, 5),
    ('SHERATON', 3, 5),
    ('SOFITEL', 3, 5),
    ('RESORT WORLD', 3, 5),
    ('MANILA HOTEL', 3, 5),
    ('SOLAIRE', 3, 5),
    ('CONRAD HOTEL', 3, 5),
    ('BELMONT', 3, 5),

    ('BURJ AL ARAB', 4, 5),
    ('MARINA BAY', 4, 5),
    ('MARRIOTT', 4, 5),
    ('HILTON', 4, 5),
    ('RITZ CARLTON', 4, 5),
    ('FAIRMONT', 4, 5),
    ('FOUR SEASONS', 4, 5),
    ('NOVOTEL', 4, 5);

-- TOURISM
INSERT INTO sections (name, year_level, course_id)VALUES
    ('PHILIPPINE AIRLINES', 1, 6),
    ('CEBU PACIFIC', 1, 6);

-- EDUCATION
INSERT INTO sections (name, year_level, course_id)VALUES
    -- BEED
    ('A', 1, 2),
    ('B', 1, 2),

    ('A', 2, 2),
    ('B', 2, 2),

    ('A', 3, 2),
    ('B', 3, 2),

    ('A', 4, 2),
    ('B', 4, 2),

    -- BSED Mathematics
    ('MATH', 1, 4),
    ('MATH', 2, 4),
    ('MATH', 3, 4),
    ('MATH', 4, 4),

    -- BSED English
    ('A', 1, 3),
    ('B', 1, 3),

    ('A', 2, 3),
    ('B', 2, 3),

    ('A', 3, 3),
    ('B', 3, 3),
    ('C', 3, 3),
    ('D', 3, 3),

    ('A', 4, 3),
    ('B', 4, 3),
    ('C', 4, 3),
    ('D', 4, 3);

-- CRIMINOLOGY
INSERT INTO sections (name, year_level, course_id)VALUES
    -- First Year
    ('ALPHA', 1, 7),
    ('BRAVO', 1, 7),
    ('CHARLIE', 1, 7),
    ('DELTA', 1, 7),
    ('ECHO', 1, 7),

    -- Second Year
    ('ALPHA', 2, 7),
    ('BRAVO', 2, 7),
    ('CHARLIE', 2, 7),
    ('DELTA', 2, 7),
    ('ECHO', 2, 7),
    ('FOXTROT', 2, 7),
    ('GOLF', 2, 7),

    -- Third Year
    ('ALPHA', 3, 7),
    ('BRAVO', 3, 7),
    ('CHARLIE', 3, 7),
    ('DELTA', 3, 7),
    ('ECHO', 3, 7),
    ('FOXTROT', 3, 7),
    ('GOLF', 3, 7),
    ('HOTEL', 3, 7),
    ('INDIA', 3, 7),
    ('JULIET', 3, 7),
    ('KILO', 3, 7),

    -- Fourth Year
    ('ALPHA', 4, 7),
    ('BRAVO', 4, 7),
    ('CHARLIE', 4, 7),
    ('DELTA', 4, 7),
    ('ECHO', 4, 7),
    ('FOXTROT', 4, 7),
    ('GOLF', 4, 7),
    ('HOTEL', 4, 7);


INSERT INTO events (
    name,
    location,
    category,
    start_date,
    end_date,
    start_time,
    end_time,
    fine,
    morning_in,
    morning_out,
    afternoon_in,
    afternoon_out
) VALUES
(
    'Buwan ng Wika',
    'College Activity Center',
    'Cultural',
    '2026-10-07',
    '2026-10-07',
    '08:00:00',
    '17:00:00',
    320.00,
    '07:52:00',
    '11:48:00',
    '13:02:00',
    '16:56:00'
),
(
    'General Assembly',
    'College Activity Center',
    'Academic',
    '2026-10-07',
    '2026-10-07',
    '09:00:00',
    '16:00:00',
    200.00,
    '08:45:00',
    '11:45:00',
    '13:00:00',
    '15:45:00'
),
(
    'Student Organization Fair',
    'University Gymnasium',
    'Student Activity',
    '2026-10-07',
    '2026-10-08',
    '08:00:00',
    '17:00:00',
    150.00,
    NULL,
    NULL,
    '13:00:00',
    '16:30:00'
);