set -exo pipefail

function clean_up {
    kill -9 $BUN_SERVE_PID

    dropdb -h $POSTGRES_HOST -p $POSTGRES_PORT -U $POSTGRES_USER -f $POSTGRES_DATABASE
}

trap clean_up EXIT
trap clean_up SIGINT

ENV_FILE=.env.test

if [ -f $ENV_FILE ]; then
    set -o allexport
    source $ENV_FILE
    set +o allexport
fi

if [ -n "$SYSTEM_POSTGRES_USER" ];
then
    bash ./scripts/setup_test_db.sh
else
    echo "Var SYSTEM_POSTGRES_USER is unset, skipping db setup" 
fi

if [ $LOG_LEVEL != "debug" ];
then
    bun db:migrate > /dev/null
else 
    bun db:migrate
fi

psql -h $POSTGRES_HOST -p $POSTGRES_PORT -U $POSTGRES_USER $POSTGRES_DATABASE < ./tests/testDbSeed.sql

if [ $LOG_LEVEL != "debug" ];
then
    bun run src/index.ts > /dev/null  &
else 
    bun run src/index.ts &
fi

BUN_SERVE_PID=$!

while [[ $(curl http://localhost:8000/status 2> /dev/null) != "unlocked" ]]
do
    echo "waiting for unlock"
    sleep 1
done

bun test tests/e2e.test.ts --timeout 60000 $@

