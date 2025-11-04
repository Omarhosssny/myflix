<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

// Database configuration
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "myflix";

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die(json_encode(['error' => 'Connection failed: ' . $conn->connect_error]));
}

// Get the request method and path
$method = $_SERVER['REQUEST_METHOD'];
$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$path = str_replace('/api.php', '', $path);

// Handle OPTIONS request for CORS
if ($method === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Route handling
switch ($path) {
    case '/movies':
        handleMovies($conn, $method);
        break;
    case '/auth/login':
        handleLogin($conn, $method);
        break;
    case '/auth/signup':
        handleSignup($conn, $method);
        break;
    case '/favorites':
        handleFavorites($conn, $method);
        break;
    default:
        if (preg_match('/\/movies\/(\w+)/', $path, $matches)) {
            handleMovieById($conn, $method, $matches[1]);
        } elseif (preg_match('/\/favorites\/(\d+)/', $path, $matches)) {
            handleUserFavorites($conn, $method, $matches[1]);
        } else {
            http_response_code(404);
            echo json_encode(['error' => 'Endpoint not found']);
        }
        break;
}

// Handle movies endpoint
function handleMovies($conn, $method) {
    if ($method === 'GET') {
        $genre = isset($_GET['genre']) ? $_GET['genre'] : '';
        $search = isset($_GET['search']) ? $_GET['search'] : '';
        
        $sql = "SELECT * FROM movies WHERE 1=1";
        
        if ($genre) {
            $sql .= " AND genre = '" . $conn->real_escape_string($genre) . "'";
        }
        
        if ($search) {
            $sql .= " AND (title LIKE '%" . $conn->real_escape_string($search) . "%' OR description LIKE '%" . $conn->real_escape_string($search) . "%')";
        }
        
        $sql .= " ORDER BY created_at DESC";
        
        $result = $conn->query($sql);
        $movies = [];
        
        if ($result->num_rows > 0) {
            while($row = $result->fetch_assoc()) {
                $row['cast'] = json_decode($row['cast']);
                $movies[] = $row;
            }
        }
        
        echo json_encode($movies);
    } elseif ($method === 'POST') {
        $data = json_decode(file_get_contents('php://input'), true);
        
        $stmt = $conn->prepare("INSERT INTO movies (id, title, description, genre, year, rating, image_url, video_url, cast) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");
        $cast_json = json_encode($data['cast']);
        $stmt->bind_param("ssssidsss", $data['id'], $data['title'], $data['description'], $data['genre'], $data['year'], $data['rating'], $data['image_url'], $data['video_url'], $cast_json);
        
        if ($stmt->execute()) {
            echo json_encode(['success' => true, 'message' => 'Movie added successfully']);
        } else {
            echo json_encode(['error' => 'Failed to add movie']);
        }
    }
}

// Handle individual movie by ID
function handleMovieById($conn, $method, $movieId) {
    if ($method === 'GET') {
        $stmt = $conn->prepare("SELECT * FROM movies WHERE id = ?");
        $stmt->bind_param("s", $movieId);
        $stmt->execute();
        $result = $stmt->get_result();
        
        if ($result->num_rows > 0) {
            $movie = $result->fetch_assoc();
            $movie['cast'] = json_decode($movie['cast']);
            echo json_encode($movie);
        } else {
            http_response_code(404);
            echo json_encode(['error' => 'Movie not found']);
        }
    }
}

// Handle user authentication - Login
function handleLogin($conn, $method) {
    if ($method === 'POST') {
        $data = json_decode(file_get_contents('php://input'), true);
        
        $stmt = $conn->prepare("SELECT id, name, email FROM users WHERE email = ? AND password = ?");
        $password_hash = hash('sha256', $data['password']); // Simple hashing (use bcrypt in production)
        $stmt->bind_param("ss", $data['email'], $password_hash);
        $stmt->execute();
        $result = $stmt->get_result();
        
        if ($result->num_rows > 0) {
            $user = $result->fetch_assoc();
            echo json_encode(['success' => true, 'user' => $user]);
        } else {
            http_response_code(401);
            echo json_encode(['error' => 'Invalid credentials']);
        }
    }
}

// Handle user authentication - Signup
function handleSignup($conn, $method) {
    if ($method === 'POST') {
        $data = json_decode(file_get_contents('php://input'), true);
        
        // Check if user already exists
        $check_stmt = $conn->prepare("SELECT id FROM users WHERE email = ?");
        $check_stmt->bind_param("s", $data['email']);
        $check_stmt->execute();
        $check_result = $check_stmt->get_result();
        
        if ($check_result->num_rows > 0) {
            http_response_code(409);
            echo json_encode(['error' => 'User already exists']);
            return;
        }
        
        // Insert new user
        $stmt = $conn->prepare("INSERT INTO users (name, email, password) VALUES (?, ?, ?)");
        $password_hash = hash('sha256', $data['password']); // Simple hashing (use bcrypt in production)
        $stmt->bind_param("sss", $data['name'], $data['email'], $password_hash);
        
        if ($stmt->execute()) {
            $userId = $conn->insert_id;
            echo json_encode(['success' => true, 'user' => ['id' => $userId, 'name' => $data['name'], 'email' => $data['email']]]);
        } else {
            echo json_encode(['error' => 'Failed to create user']);
        }
    }
}

// Handle favorites
function handleFavorites($conn, $method) {
    if ($method === 'POST') {
        $data = json_decode(file_get_contents('php://input'), true);
        
        $stmt = $conn->prepare("INSERT IGNORE INTO favorites (user_id, movie_id) VALUES (?, ?)");
        $stmt->bind_param("is", $data['user_id'], $data['movie_id']);
        
        if ($stmt->execute()) {
            echo json_encode(['success' => true, 'message' => 'Added to favorites']);
        } else {
            echo json_encode(['error' => 'Failed to add favorite']);
        }
    } elseif ($method === 'DELETE') {
        $data = json_decode(file_get_contents('php://input'), true);
        
        $stmt = $conn->prepare("DELETE FROM favorites WHERE user_id = ? AND movie_id = ?");
        $stmt->bind_param("is", $data['user_id'], $data['movie_id']);
        
        if ($stmt->execute()) {
            echo json_encode(['success' => true, 'message' => 'Removed from favorites']);
        } else {
            echo json_encode(['error' => 'Failed to remove favorite']);
        }
    }
}

// Handle user favorites
function handleUserFavorites($conn, $method, $userId) {
    if ($method === 'GET') {
        $stmt = $conn->prepare("
            SELECT m.* FROM movies m 
            INNER JOIN favorites f ON m.id = f.movie_id 
            WHERE f.user_id = ? 
            ORDER BY f.created_at DESC
        ");
        $stmt->bind_param("i", $userId);
        $stmt->execute();
        $result = $stmt->get_result();
        
        $favorites = [];
        if ($result->num_rows > 0) {
            while($row = $result->fetch_assoc()) {
                $row['cast'] = json_decode($row['cast']);
                $favorites[] = $row;
            }
        }
        
        echo json_encode($favorites);
    }
}

$conn->close();
?>