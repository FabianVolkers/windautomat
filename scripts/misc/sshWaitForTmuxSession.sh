


waitForTmuxSession () {

command=$1

echo "Waiting for $command tmux session"
while ! ssh -i ~/.ssh/windautomat_id_ed25519 windautomat@10.25.77.10 "tmux list-sessions > /dev/null 2>&1"
do
    echo -n "."
    sleep 1
done

echo "."

tmux_session_name=$(ssh -i ~/.ssh/windautomat_id_ed25519 windautomat@10.25.77.10 "tmux list-sessions" | awk '{print $1}' | sed 's/://')

echo ""
echo "Attaching to tmux session $tmux_session_name"

 ssh -i ~/.ssh/windautomat_id_ed25519 -t windautomat@10.25.77.10 "tmux attach -t $tmux_session_name > /dev/null 2>&1"

echo "$command completed"

echo ""
}

waitForTmuxSession "apt-get update"

# wait for ping to disappear
echo "Waiting for target host to shutdown for backup"
while ping -c 1 -n 10.25.77.10 &> /dev/null
do
    echo -n "."
    sleep 1
done
echo "."
echo ""
echo "Target host is offline"
echo ""

# wait for ping to come back
echo "Waiting for target host to come back online"
while ! ping -c 1 -n 10.25.77.10 &> /dev/null
do
    echo -n "."
    sleep 1
done

echo "."
echo ""
echo "Target host is back online"
echo ""

waitForTmuxSession "apt-get upgrade"
