command=$1

echo "Waiting for $command tmux session"
while ! tmux list-sessions > /dev/null 2>&1
do
    echo -n "."
    sleep 1
done

echo "."

tmux_session_name=$(tmux list-sessions | awk '{print $1}' | sed 's/://')

echo ""
echo "Attaching to tmux session $tmux_session_name"

tmux attach -t $tmux_session_name -r > /dev/null 2>&1

echo "$command completed"

echo ""
