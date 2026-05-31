-- RoadSoS AI – PostgreSQL Schema
-- Run: psql -U postgres -d roadsos_db -f schema.sql

CREATE DATABASE roadsos_db;
\c roadsos_db;

-- Accident Reports
CREATE TABLE IF NOT EXISTS accident_reports (
    id              SERIAL PRIMARY KEY,
    description     TEXT NOT NULL,
    accident_type   VARCHAR(100),
    location_address TEXT,
    latitude        DOUBLE PRECISION,
    longitude       DOUBLE PRECISION,
    image_path      VARCHAR(500),
    status          VARCHAR(50) DEFAULT 'pending',
    created_at      TIMESTAMPTZ DEFAULT NOW(),
    updated_at      TIMESTAMPTZ
);

CREATE INDEX idx_reports_created_at ON accident_reports(created_at DESC);
CREATE INDEX idx_reports_status ON accident_reports(status);
CREATE INDEX idx_reports_location ON accident_reports(latitude, longitude)
    WHERE latitude IS NOT NULL AND longitude IS NOT NULL;

-- AI Analyses
CREATE TABLE IF NOT EXISTS ai_analyses (
    id                   SERIAL PRIMARY KEY,
    report_id            INTEGER NOT NULL REFERENCES accident_reports(id) ON DELETE CASCADE,
    severity             VARCHAR(50) NOT NULL,
    confidence           INTEGER,
    risks                JSONB DEFAULT '[]',
    do_now               JSONB DEFAULT '[]',
    avoid                JSONB DEFAULT '[]',
    recommended_facility VARCHAR(200),
    additional_notes     TEXT,
    raw_response         TEXT,
    created_at           TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_analyses_report_id ON ai_analyses(report_id);
CREATE INDEX idx_analyses_severity ON ai_analyses(severity);
CREATE INDEX idx_analyses_created_at ON ai_analyses(created_at DESC);

-- Emergency Services
CREATE TABLE IF NOT EXISTS emergency_services (
    id           SERIAL PRIMARY KEY,
    name         VARCHAR(200) NOT NULL,
    service_type VARCHAR(50) NOT NULL,  -- hospital | ambulance | police
    address      TEXT,
    phone        VARCHAR(50),
    latitude     DOUBLE PRECISION NOT NULL,
    longitude    DOUBLE PRECISION NOT NULL,
    is_active    BOOLEAN DEFAULT TRUE,
    created_at   TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_services_type ON emergency_services(service_type);
CREATE INDEX idx_services_location ON emergency_services(latitude, longitude);

-- Seed emergency services (Chennai, India – sample data)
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
