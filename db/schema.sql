CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(120) NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'USER'
        CHECK (role IN ('USER', 'ARTIST', 'MODERATOR', 'ADMIN')),
    bio TEXT,
    avatar_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS genres (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS beats (
    id SERIAL PRIMARY KEY,
    title VARCHAR(120) NOT NULL,
    bpm INTEGER NOT NULL CHECK (bpm >= 40 AND bpm <= 300),
    musical_key VARCHAR(15) NOT NULL,
    price NUMERIC(10, 2) NOT NULL DEFAULT 0.00 CHECK (price >= 0),
    is_free BOOLEAN NOT NULL DEFAULT FALSE,
    audio_url TEXT,
    cover_url TEXT,
    producer_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    genre_id INTEGER REFERENCES genres(id) ON DELETE SET NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS comments (
    id SERIAL PRIMARY KEY,
    content TEXT NOT NULL,
    beat_id INTEGER NOT NULL REFERENCES beats(id) ON DELETE CASCADE,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    parent_id INTEGER REFERENCES comments(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS artist_posts (
    id SERIAL PRIMARY KEY,
    title VARCHAR(150),
    body TEXT NOT NULL,
    author_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO genres (name, description) VALUES
    ('Trap', 'Modern hip-hop instrumentals with heavy 808s and crisp hi-hat rolls'),
    ('Boom Bap', 'Classic 90s-inspired dusty drums and chopped samples'),
    ('Phonk', 'Dark Memphis vocal chops, cowbells, and distorted bass'),
    ('Lo-Fi', 'Chill, warm, nostalgic beats suited for study and freestyle'),
    ('R&B', 'Smooth chords, lush pads, and soulful percussion')
ON CONFLICT (name) DO NOTHING;

INSERT INTO users (username, email, password_hash, role, bio) VALUES
    ('dmitry_rspkn', 'dmitry@aurumtape.local', 'placeholder_hash_1', 'ADMIN', 'Founder & developer of Aurum Tape'),
    ('aurum_artist', 'artist@aurumrecords.local', 'placeholder_hash_2', 'ARTIST', 'Resident artist at Aurum Records'),
    ('supervasya_228', 'vasya@aurumtape.local', 'placeholder_hash_3', 'USER', 'Beat digger and freestyle MC')
ON CONFLICT (username) DO NOTHING;

INSERT INTO beats (title, bpm, musical_key, price, is_free, producer_id, genre_id) VALUES
    ('Astana Nightfall', 138, 'Cm', 29.99, FALSE, 1, 1),
    ('Steppe', 142, 'F#m', 0.00, TRUE, 1, 3),
    ('Koluton', 88, 'Am', 19.99, FALSE, 1, 2),
    ('Rain Over Esil', 76, 'Dm', 0.00, TRUE, 1, 4),
    ('Song for ......', 94, 'Em', 34.99, FALSE, 1, 5),
    ('Husky type beat', 150, 'Gm', 24.99, FALSE, 1, 1),
    ('Dusty Cassette', 84, 'Bb', 0.00, TRUE, 1, 2),
    ('Neon KZT', 145, 'F#m', 39.99, FALSE, 1, 3);