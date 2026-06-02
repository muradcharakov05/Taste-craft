import psycopg2
from DataBase.DB_ino import DB_NAME, DB_HOST, DB_USER, DB_PASSWORD, DB_PORT
from psycopg2 import Error
from fastapi import HTTPException


def get_db():
    try:
        conn = psycopg2.connect(dbname=DB_NAME, host=DB_HOST, user=DB_USER,
                                password=DB_PASSWORD, port=DB_PORT,
                                client_encoding='utf-8')
        conn.autocommit = True

        return conn
    except Error as e:
        print(f"Ошибка подключения к PostgreSQL: {e}")
        raise HTTPException(status_code=500,
                            detail="Database connection error")


# Пользователи
def create_user_table():
    conn = None
    try:
        conn = get_db()
        with conn.cursor() as cursor:
            cursor.execute(
                """
                    CREATE TABLE IF NOT EXISTS users (
                        id SERIAL PRIMARY KEY,
                        email VARCHAR(100) NOT NULL UNIQUE,
                        password VARCHAR(255) NOT NULL,
                        name VARCHAR (100) NOT NULL
                        )
                """

        )
        # Создание индекса
        cursor.execute(
            """
                CREATE INDEX IF NOT EXISTS index_users_emain ON users(email)
            """
            )
    finally:
        if conn:
            conn.close()


# Избранные объявления
def create_favorite_table():
    conn = None
    try:
        conn = get_db()
        with conn.cursor() as cursor:
            cursor.execute("""
                                CREATE TABLE IF NOT EXISTS favorite_recipe (
                                    id  SERIAL PRIMARY KEY,
                                    user_id INT NOT NULL,
                                    recipe_id INT NOT NULL,

                        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,

                        FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE,
                            CONSTRAINT unique_user_recipe UNIQUE (user_id, recipe_id)

                                )
                        """)
    finally:
        if conn:
            conn.close()

# Рецепты
def create_recipe_table():
    conn = None
    try:
        conn = get_db()
        with conn.cursor() as cursor:
            cursor.execute("""
                CREATE TABLE IF NOT EXISTS recipes (
                    id SERIAL PRIMARY KEY,
                    category_id INT NOT NULL,
                    description TEXT NOT NULL,
                    difficulty_level VARCHAR(20) NOT NULL,
                    cooking_time INTERVAL NOT NULL,
                    photo_url VARCHAR(255),

                FOREIGN KEY (category_id) REFERENCES category(id) ON DELETE RESTRICT,

                CONSTRAINT valid_difficulty CHECK (difficulty_level IN ('легко',
                'средне', 'сложно'))
                )
            """)
    finally:
        if conn:
            conn.close()


# Фото для рецептов
def create_photo_table():
    conn = None
    try:
        conn = get_db()
        with conn.cursor() as cursor:
            cursor.execute("""
                CREATE TABLE IF NOT EXISTS recipe_photos (
                    id SERIAL PRIMARY KEY,
                    recipe_id INT NOT NULL,
                    url VARCHAR(255) NOT NULL,
                    is_main BOOLEAN DEFAULT false,
                    FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE
                )
            """)
    finally:
        if conn:
            conn.close()


# Таблица категории рецептов
def create_category_table():
    conn = None
    try:
        conn = get_db()
        with conn.cursor() as cursor:
            cursor.execute("""
                                CREATE TABLE IF NOT EXISTS category(
                                    id SERIAL PRIMARY KEY,
                                    category_name VARCHAR(50) NOT NULL UNIQUE
                                    )
                        """)

            cursor.execute("""
                CREATE INDEX IF NOT EXISTS index_category ON category(category_name)
                        """)
    finally:
        if conn:
            conn.close()


def login_user(login, password):
    conn = None
    try:
        conn = get_db()
        with conn.cursor() as cursor:
            cursor.execute("""
                SELECT * FROM users WHERE email = %s
            """, (login,))
            log = cursor.fetchone()

            if log is not None and log[1] == login:
                if log[2] == password:
                    return {"status": "success", "message": "Добро пожаловать!"}
                else:
                    return {"status": "error", "message": "Неверный пароль!"}
            else:
                return {"status": "error", "message": "Пользователя нет!"}
    except Error as e:
        print(f"Ошибка при работе с PostgreSQL: {e}")
        return {"status": "error", "message": "Ошибка сервера"}
    finally:
        if conn:
            conn.close()


def reg_user(login, password, username):
    conn = None
    try:
        conn = get_db()
        with conn.cursor() as cursor:
            cursor.execute("""
                                INSERT INTO users (email, password, name)
                                VALUES (%s,%s,%s)
                        """, (login, password, username,))
            print(cursor.rowcount)
            if cursor.rowcount == 1:
                return {"status": "success",
                        "message": "Вы зарегестрированы!"}
            else:
                return {"status": "error",
                        "message": "Логин имеется в системе!"}
    except Error as e:
        print(f"Ошибка при работе с PostgreSQL: {e}")
        return {"status": "error", "message": "Ошибка сервера"}
    finally:
        if conn:
            conn.close()


# create_recipe_table()
# create_photo_table()
# create_user_table()
# create_favorite_table()
# reg_user("ps@mail.ru", "33772", "Григорий  Маликов")