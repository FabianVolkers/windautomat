ENV_FILE=.env.test

set -o allexport
source $ENV_FILE
set +o allexport

bash ./scripts/setup_test_db.sh

bun --env-file=./$ENV_FILE db:migrate

psql $POSTGRES_DATABASE < ./tests/testDbSeed.sql

bun --env-file=./$ENV_FILE run src/index.ts  &

BUN_SERVE_PID=$!

while [[ $(curl http://localhost:8000/status 2> /dev/null) != "unlocked" ]]
do
    echo "waiting for unlock"
    sleep 1
done

bun --env-file=./$ENV_FILE test tests/api.test.ts --test-name-pattern application

kill -9 $BUN_SERVE_PID

dropdb -f $POSTGRES_DATABASE