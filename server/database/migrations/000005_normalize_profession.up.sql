CREATE TABLE professions (
    id SERIAL PRIMARY KEY,
    profession_name VARCHAR(80) NOT NULL UNIQUE
);

INSERT INTO professions (profession_name) VALUES 
('House Maid'),
('Security Guard'),
('Driver');

ALTER TABLE service_providers 
ADD COLUMN profession_id INT;

ALTER TABLE service_providers 
ADD CONSTRAINT fk_service_provider_profession
FOREIGN KEY (profession_id) 
REFERENCES professions(id);

ALTER TABLE service_providers 
DROP COLUMN profession;