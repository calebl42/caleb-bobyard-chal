#!/bin/sh

DB_HOST="db"
DB_USER="sysadmin"
DB_NAME="comments_db"

while ! pg_isready -h "$DB_HOST" -U "$DB_USER" -d "$DB_NAME" -q; do
  sleep 1
done

python3 manage.py makemigrations
python3 manage.py migrate
python3 manage.py runserver 0.0.0.0:8000