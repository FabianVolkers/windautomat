set -euxo pipefail

ENV_FILE=.env.test

set -o allexport
source $ENV_FILE
set +o allexport

if [ $LOG_LEVEL != "debug" ];
then
    STDOUT="> /dev/null"
fi

if [ -n "$SYSTEM_POSTGRES_USER" ];
then
    bash ./scripts/setup_test_db.sh
else
    echo "Var SYSTEM_POSTGRES_USER is unset, skipping db setup" 
fi

bun --env-file=./$ENV_FILE db:migrate $STDOUT

psql -h $POSTGRES_HOST -p $POSTGRES_PORT -U $POSTGRES_USER $POSTGRES_DATABASE < ./tests/testDbSeed.sql

bun --env-file=./$ENV_FILE run src/index.ts $STDOUT  &

BUN_SERVE_PID=$!

while [[ $(curl http://localhost:8000/status 2> /dev/null) != "unlocked" ]]
do
    echo "waiting for unlock"
    sleep 1
done

bun --env-file=./$ENV_FILE test tests/api.test.ts $@

kill -9 $BUN_SERVE_PID

dropdb -h $POSTGRES_HOST -p $POSTGRES_PORT -U $POSTGRES_USER -f $POSTGRES_DATABASE