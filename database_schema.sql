-- MyFlix Database Schema
-- MySQL Database for Netflix-style Streaming Website

-- Create database
CREATE DATABASE IF NOT EXISTS myflix CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE myflix;

-- Users Table
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    avatar_url VARCHAR(500) DEFAULT NULL,
    subscription_type ENUM('free', 'premium') DEFAULT 'free',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_subscription (subscription_type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Movies Table
CREATE TABLE movies (
    id VARCHAR(50) PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    genre VARCHAR(50) NOT NULL,
    year INT NOT NULL,
    rating DECIMAL(3,1) DEFAULT 0.0,
    duration_minutes INT DEFAULT 0,
    image_url VARCHAR(500),
    backdrop_url VARCHAR(500),
    video_url VARCHAR(500),
    trailer_url VARCHAR(500),
    cast JSON,
    director VARCHAR(100),
    language VARCHAR(50) DEFAULT 'English',
    country VARCHAR(50),
    is_premium BOOLEAN DEFAULT FALSE,
    view_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_genre (genre),
    INDEX idx_year (year),
    INDEX idx_rating (rating),
    INDEX idx_premium (is_premium),
    FULLTEXT(title, description)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Favorites Table
CREATE TABLE favorites (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    movie_id VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE,
    UNIQUE KEY unique_favorite (user_id, movie_id),
    INDEX idx_user_favorites (user_id),
    INDEX idx_movie_favorites (movie_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Ratings Table
CREATE TABLE ratings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    movie_id VARCHAR(50) NOT NULL,
    rating DECIMAL(3,1) NOT NULL CHECK (rating >= 0.0 AND rating <= 10.0),
    review TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE,
    UNIQUE KEY unique_rating (user_id, movie_id),
    INDEX idx_user_ratings (user_id),
    INDEX idx_movie_ratings (movie_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Watch History Table
CREATE TABLE watch_history (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    movie_id VARCHAR(50) NOT NULL,
    watch_position_seconds INT DEFAULT 0,
    completed BOOLEAN DEFAULT FALSE,
    last_watched TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE,
    UNIQUE KEY unique_watch (user_id, movie_id),
    INDEX idx_user_history (user_id),
    INDEX idx_last_watched (last_watched)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Movie Views Table (for tracking popularity)
CREATE TABLE movie_views (
    id INT AUTO_INCREMENT PRIMARY KEY,
    movie_id VARCHAR(50) NOT NULL,
    user_id INT,
    ip_address VARCHAR(45),
    user_agent TEXT,
    view_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_movie_views (movie_id),
    INDEX idx_view_date (view_date),
    INDEX idx_user_views (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert Sample Data

-- Sample Movies
INSERT INTO movies (id, title, description, genre, year, rating, duration_minutes, image_url, backdrop_url, cast, director) VALUES
('dark-knight', 'The Dark Knight', 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.', 'action', 2008, 9.0, 152, 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg', 'https://image.tmdb.org/t/p/original/qJ2tW6WMUDux911r6m7haRef0WH.jpg', '["Christian Bale", "Heath Ledger", "Aaron Eckhart", "Michael Caine"]', 'Christopher Nolan'),

('avengers', 'The Avengers', 'Earth\'s mightiest heroes must come together and learn to fight as a team if they are going to stop the mischievous Loki and his alien army from enslaving humanity.', 'action', 2012, 8.0, 143, 'https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg', 'https://image.tmdb.org/t/p/original/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg', '["Robert Downey Jr.", "Chris Evans", "Mark Ruffalo", "Chris Hemsworth"]', 'Joss Whedon'),

('inception', 'Inception', 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.', 'scifi', 2010, 8.8, 148, 'https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg', 'https://image.tmdb.org/t/p/original/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg', '["Leonardo DiCaprio", "Marion Cotillard", "Tom Hardy", "Ellen Page"]', 'Christopher Nolan'),

('interstellar', 'Interstellar', 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.', 'scifi', 2014, 8.6, 169, 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg', 'https://image.tmdb.org/t/p/original/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg', '["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain", "Michael Caine"]', 'Christopher Nolan'),

('hangover', 'The Hangover', 'Three buddies wake up from a bachelor party in Las Vegas, with no memory of the previous night and the bachelor missing.', 'comedy', 2009, 7.7, 100, 'https://image.tmdb.org/t/p/w500/uluhlXqQPOohbq2zkwR2eHTdxnF.jpg', 'https://image.tmdb.org/t/p/original/uluhlXqQPOohbq2zkwR2eHTdxnF.jpg', '["Bradley Cooper", "Ed Helms", "Zach Galifianakis", "Justin Bartha"]', 'Todd Phillips'),

('superbad', 'Superbad', 'Two co-dependent high school seniors are forced to deal with separation anxiety after their plan to stage a booze-soaked party goes awry.', 'comedy', 2007, 7.6, 113, 'https://image.tmdb.org/t/p/w500/ek8e8txUyUwd2BNqj6lFEerJfbq.jpg', 'https://image.tmdb.org/t/p/original/ek8e8txUyUwd2BNqj6lFEerJfbq.jpg', '["Jonah Hill", "Michael Cera", "Christopher Mintz-Plasse", "Bill Hader"]', 'Greg Mottola'),

('forrest-gump', 'Forrest Gump', 'The presidencies of Kennedy and Johnson, the events of Vietnam, Watergate and other historical events unfold from the perspective of an Alabama man.', 'drama', 1994, 8.8, 142, 'https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg', 'https://image.tmdb.org/t/p/original/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg', '["Tom Hanks", "Robin Wright", "Gary Sinise", "Sally Field"]', 'Robert Zemeckis'),

('shawshank', 'The Shawshank Redemption', 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.', 'drama', 1994, 9.3, 142, 'https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg', 'https://image.tmdb.org/t/p/original/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg', '["Tim Robbins", "Morgan Freeman", "Bob Gunton", "William Sadler"]', 'Frank Darabont'),

('matrix', 'The Matrix', 'A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.', 'scifi', 1999, 8.7, 136, 'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg', 'https://image.tmdb.org/t/p/original/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg', '["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss", "Hugo Weaving"]', 'The Wachowskis'),

('pulp-fiction', 'Pulp Fiction', 'The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.', 'drama', 1994, 8.9, 154, 'https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg', 'https://image.tmdb.org/t/p/original/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg', '["John Travolta", "Uma Thurman", "Samuel L. Jackson", "Bruce Willis"]', 'Quentin Tarantino'),

('john-wick', 'John Wick', 'An ex-hit-man comes out of retirement to track down the gangsters that took everything from him.', 'action', 2014, 7.4, 101, 'https://image.tmdb.org/t/p/w500/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg', 'https://image.tmdb.org/t/p/original/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg', '["Keanu Reeves", "Michael Nyqvist", "Alfie Allen", "Adrianne Palicki"]', 'Chad Stahelski'),

('step-brothers', 'Step Brothers', 'Two aimless middle-aged losers still living at home are forced against their will to become roommates when their parents marry.', 'comedy', 2008, 6.9, 98, 'https://image.tmdb.org/t/p/w500/wRR62FG47kNROWFS6jj8ha3dJBt.jpg', 'https://image.tmdb.org/t/p/original/wRR62FG47kNROWFS6jj8ha3dJBt.jpg', '["Will Ferrell", "John C. Reilly", "Mary Steenburgen", "Richard Jenkins"]', 'Adam McKay');

-- Sample User (for testing)
INSERT INTO users (name, email, password) VALUES
('Demo User', 'demo@myflix.com', SHA2('demo123', 256)),
('John Doe', 'john@example.com', SHA2('password123', 256));

-- Sample Favorites
INSERT INTO favorites (user_id, movie_id) VALUES
(1, 'dark-knight'),
(1, 'inception'),
(1, 'interstellar'),
(2, 'avengers'),
(2, 'john-wick');

-- Sample Ratings
INSERT INTO ratings (user_id, movie_id, rating, review) VALUES
(1, 'dark-knight', 9.5, 'Absolutely incredible movie with outstanding performance by Heath Ledger.'),
(1, 'inception', 9.0, 'Mind-bending plot that keeps you thinking long after the credits roll.'),
(2, 'avengers', 8.5, 'Great superhero ensemble movie with amazing action sequences.');

-- Update movie view counts
UPDATE movies SET view_count = FLOOR(RAND() * 1000000) + 10000;

-- Create indexes for better performance
CREATE INDEX idx_movies_genre_rating ON movies(genre, rating DESC);
CREATE INDEX idx_movies_year_rating ON movies(year DESC, rating DESC);
CREATE INDEX idx_favorites_created ON favorites(created_at DESC);
CREATE INDEX idx_ratings_rating ON ratings(rating DESC);

-- Create views for common queries
CREATE VIEW popular_movies AS
SELECT 
    m.*,
    COALESCE(AVG(r.rating), m.rating) as avg_user_rating,
    COUNT(r.id) as rating_count,
    COUNT(f.id) as favorite_count
FROM movies m
LEFT JOIN ratings r ON m.id = r.movie_id
LEFT JOIN favorites f ON m.id = f.movie_id
GROUP BY m.id
ORDER BY m.view_count DESC, avg_user_rating DESC;

CREATE VIEW trending_movies AS
SELECT 
    m.*,
    COALESCE(COUNT(mv.id), 0) as recent_views
FROM movies m
LEFT JOIN movie_views mv ON m.id = mv.movie_id AND mv.view_date >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
GROUP BY m.id
ORDER BY recent_views DESC, m.rating DESC
LIMIT 20;