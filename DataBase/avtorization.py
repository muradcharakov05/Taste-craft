import psycopg2

from DB_ino import DB_NAME, DB_HOST, DB_USER, DB_PASSWORD, DB_PORT

conn = psycopg2.connect(dbname=DB_NAME, host=DB_HOST, user=DB_USER,
                        password=DB_PASSWORD, port=DB_PORT)
cursor = conn.cursor()
conn.autocommit = True


def add_category(category):
    cursor.execute("""
                    INSERT INTO category (category_name)
                    VALUES (%s)
                   """, (category,))


def check():
    cursor.execute("select * from category")
    rows = cursor.fetchall()
    for row in rows:
        print(f"{row[0]}   {row[1]}")


def register(login, password):
    cursor.execute("""SELECT *
                        FROM users
                        WHERE email = (%s)
                        """, (login,))
    log = cursor.fetchone()

    if log is not None and log[1] == login:
        if log[2] == password:
            print("Добро пожаловать!")
        else:
            print("Неверный пароль!")
    else:
        print("Пользователя нет!")


# cursor.execute("""
#                 INSERT INTO users (email, password, name)
#                 VALUES (%s,%s,%s)
#                """, ("pshukov@gmail.com", "123123", "RP"))
register("pshukov@gmail.com", "123123")

cursor.close()