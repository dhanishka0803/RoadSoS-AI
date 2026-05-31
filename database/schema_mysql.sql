-- RoadSoS AI – MySQL Schema
-- Run: mysql -u root -p roadsos_db < schema_mysql.sql

CREATE DATABASE IF NOT EXISTS roadsos_db;
USE roadsos_db;

-- Accident Reports
CREATE TABLE IF NOT EXISTS accident_reports (
    id               INT AUTO_INCREMENT PRIMARY KEY,
    description      TEXT NOT NULL,
    accident_type    VARCHAR(100),
    location_address TEXT,
    latitude         DOUBLE,
    longitude        DOUBLE,
    image_path       VARCHAR(500),
    status           VARCHAR(50) DEFAULT 'pending',
    created_at       DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at       DATETIME ON UPDATE CURRENT_TIMESTAMP
);

CREATE INDEX idx_reports_created_at ON accident_reports(created_at DESC);
CREATE INDEX idx_reports_status ON accident_reports(status);

-- AI Analyses
CREATE TABLE IF NOT EXISTS ai_analyses (
    id                   INT AUTO_INCREMENT PRIMARY KEY,
    report_id            INT NOT NULL,
    severity             VARCHAR(50) NOT NULL,
    confidence           INT,
    risks                JSON DEFAULT (JSON_ARRAY()),
    do_now               JSON DEFAULT (JSON_ARRAY()),
    avoid                JSON DEFAULT (JSON_ARRAY()),
    recommended_facility VARCHAR(200),
    additional_notes     TEXT,
    raw_response         TEXT,
    created_at           DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (report_id) REFERENCES accident_reports(id) ON DELETE CASCADE
);

CREATE INDEX idx_analyses_report_id ON ai_analyses(report_id);
CREATE INDEX idx_analyses_severity ON ai_analyses(severity);

-- Emergency Services
CREATE TABLE IF NOT EXISTS emergency_services (
    id           INT AUTO_INCREMENT PRIMARY KEY,
    name         VARCHAR(200) NOT NULL,
    service_type VARCHAR(50) NOT NULL,
    address      TEXT,
    phone        VARCHAR(50),
    latitude     DOUBLE NOT NULL,
    longitude    DOUBLE NOT NULL,
    is_active    BOOLEAN DEFAULT TRUE,
    created_at   DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_services_type ON emergency_services(service_type);

-- Seed emergency services (Chennai, India)
INSERT INTO emergency_services (name, service_type, address, phone, latitude, longitude) VALUES
('Government General Hospital',  'hospital',  'Park Town, Chennai',          '044-25305000', 13.0827, 80.2707),
('Apollo Hospitals',             'hospital',  'Greams Road, Chennai',        '044-28290200', 13.0569, 80.2425),
('Fortis Malar Hospital',        'hospital',  'Adyar, Chennai',              '044-42892222', 13.0067, 80.2574),
('MIOT International',           'hospital',  'Manapakkam, Chennai',         '044-22490000', 13.0143, 80.1748),
('Government Ambulance Service', 'ambulance', 'Central Dispatch, Chennai',   '108',          13.0900, 80.2800),
('Private Ambulance – Ziqitza',  'ambulance', 'Pan Chennai',                 '1800-419-1102',13.0750, 80.2650),
('Chennai City Police HQ',       'police',    'Vepery, Chennai',             '100',          13.0900, 80.2750),
('Egmore Police Station',        'police',    'Egmore, Chennai',             '044-28194000', 13.0800, 80.2600),
('Traffic Police Control Room',  'police',    'Anna Salai, Chennai',         '103',          13.0650, 80.2500);
