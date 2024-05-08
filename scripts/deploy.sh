#!/bin/bash

set -e

POSTGRESQL_PACKAGE=postgresql-16
GITHUB_AUTH="Authorization: Bearer $GITHUB_TOKEN"
GITHUB_API_VERSION="X-GitHub-Api-Version: 2022-11-28"
BASENAME="windautomat-linux-x64"
NAME="$BASENAME-$VERSION"
WINDAUTOMAT_PATH=/usr/local/bin/windautomat
WINDAUTOMAT_WORKING_DIR=/etc/windautomat
WINDAUTOMAT_USER=windautomat
WINDAUTOMAT_SERVICE_NAME=windautomat.service

DEPENDENCIES="curl jq"


echo "Checking for sudo"
sudo -v && echo "OK" || ( echo "sudo not available" && exit 1 )

echo "Checking for apt-get"
which apt-get && echo "OK" || ( echo "apt-get not found" && exit 1 )

echo "Updating apt"
#sudo apt-get update && sudo apt-get upgrade -y

echo "Checking dependencies"

deps_to_install=""

for dep in $DEPENDENCIES
do
    echo "Checking for $dep"
    which $dep && echo "$dep OK" || deps_to_install="$deps_to_install $dep"
done

if [ -n "$deps_to_install" ]; then
    echo "Installing missing dependencies"
    sudo apt-get install -y $deps_to_install
fi


echo "Checking if $POSTGRESQL_PACKAGE is installed"

if dpkg -l | grep $POSTGRESQL_PACKAGE ; then
    echo "$POSTGRESQL_PACKAGE already installed"
else
    echo "Configuring postgres repository"
    sudo apt-get install -y postgresql-common
    sudo /usr/share/postgresql-common/pgdg/apt.postgresql.org.sh

    echo "Installing postgres"
    sudo apt-get install -y postgresql-16
fi

echo "Looking for release assets"
assets_url=$(curl -fL \
                -H "Accept: application/vnd.github+json" \
                -H "$GITHUB_AUTH" \
                -H "$GITHUB_API_VERSION" \
                https://api.github.com/repos/FabianVolkers/windautomat/releases/tags/$VERSION | jq -r .assets_url
    )

printf "\nLooking for asset $NAME.tar.gz\n"
asset=$(curl -fL \
            -H "Accept: application/vnd.github+json" \
            -H "$GITHUB_AUTH" \
            -H "$GITHUB_API_VERSION" \
            $assets_url | jq --arg name "$NAME.tar.gz" '.[] | select(.name == $name)'
  )

asset_url=$(echo $asset | jq -r .url)

if [[ -z $asset_url ]]; then
    echo "Asset url not found, exiting" 
    exit 1
fi

printf "\nDownloading windautomat binary from $asset_url\n"
curl -fL \
  -H "Accept: application/octet-stream" \
  -H "$GITHUB_AUTH" \
  -H "$GITHUB_API_VERSION" \
  -o /tmp/$NAME.tar.gz \
  $asset_url

printf "\nExtract windautomat binary to $WINDAUTOMAT_PATH\n"
tar -xvf /tmp/$NAME.tar.gz --directory /tmp && sudo mv /tmp/$BASENAME $WINDAUTOMAT_PATH || exit 1

rm /tmp/$NAME*

echo "Ensure $WINDAUTOMAT_WORKING_DIR exists"
sudo mkdir -p $WINDAUTOMAT_WORKING_DIR
sudo chown -R $WINDAUTOMAT_USER:$WINDAUTOMAT_USER $WINDAUTOMAT_PATH

printf "\n\n#################################################################################\n\n"
echo "The database is not automatically initialised"
echo "Please perform migrations manually"
echo "Check https://github.com/FabianVolkers/windautomat/tree/main/src/db for details"
printf "\n\n#################################################################################\n\n"

echo "Creating systemd service file"

cat << EOF | sudo tee /etc/systemd/system/$WINDAUTOMAT_SERVICE_NAME
[Unit]
Description=WindAutomat
# start the app after the network is available
After=network.target

[Service]
Type=simple
User=$WINDAUTOMAT_USER
# path to your application's root directory
WorkingDirectory=$WINDAUTOMAT_WORKING_DIR

ExecStart=$WINDAUTOMAT_PATH

Restart=always

[Install]
# start the app automatically
WantedBy=multi-user.target

EOF

sudo systemctl daemon-reload
sudo systemctl stop $WINDAUTOMAT_SERVICE_NAME || echo "Service $WINDAUTOMAT_SERVICE_NAME not running"
sudo systemctl enable $WINDAUTOMAT_SERVICE_NAME
sudo systemctl start $WINDAUTOMAT_SERVICE_NAME