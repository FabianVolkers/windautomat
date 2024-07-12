
USER=$1

echo "Creating user windautomat on machine"
ssh $USER@$MACHINE adduser windautomat

echo "Generating new SSH key pair"
ssh-keygen

echo "Copying public key to machine"
ssh-copy-id

echo "Disabling SSH password auth for user windautomat"

echo "Enabling passwordless sudo for user windautomat"

echo "Store SSH private key in bitwarden"

echo "Create machine in windautomat"



cat priv key