##################
# Database setup #
##################

echo "Checking if postgres user $POSTGRES_USER exists"
if sudo -u $SYSTEM_POSTGRES_USER psql postgres -tXAc "SELECT 1 FROM pg_roles WHERE rolname='$POSTGRES_USER'" | grep -q 1; then
    echo "postgres user $POSTGRES_USER already exists"
else
    echo "Creating postgres user $POSTGRES_USER"
    sudo -u $SYSTEM_POSTGRES_USER createuser $POSTGRES_USER
fi

echo "Set postgres user $POSTGRES_USER password to $POSTGRES_PASSWORD"
sudo -u $SYSTEM_POSTGRES_USER psql -c "ALTER USER $POSTGRES_USER PASSWORD '$POSTGRES_PASSWORD';"

echo "Checking if database $POSTGRES_DATABASE exists"
if sudo -u $SYSTEM_POSTGRES_USER psql -lqt | cut -d \| -f 1 | grep -qw $POSTGRES_DATABASE; then
    echo "Found database $POSTGRES_DATABASE"
else
    echo "Creating database $POSTGRES_DATABASE"
    sudo -u $SYSTEM_POSTGRES_USER createdb --owner $POSTGRES_USER $POSTGRES_DATABASE
fi

echo "Checking if schema windautomat exists"
if sudo -u $SYSTEM_POSTGRES_USER psql $POSTGRES_USER -tXAc "SELECT 1 FROM information_schema.schemata WHERE schema_name = 'windautomat';" | grep -q 1; then
    echo "Schema windautomat already exists"
else
    echo "Creating schema windautomat"
    sudo -u $SYSTEM_POSTGRES_USER psql $POSTGRES_USER -tXAc "CREATE SCHEMA windautomat AUTHORIZATION $POSTGRES_USER;"
fi
