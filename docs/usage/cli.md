# CLI

The WindAutomat comes bundled with a small administrative CLI tool providing the following features.

## DB Migrations

The cli tool can apply outstanding DB migrations using `windautomat db migrate`

## Encryption

The initial master password can be set using `windautomat encryption lock`

## Documentation

The cli tool can also generate the API documentation from schema and test data files using `windautomat docs generate`.

## Matrix Login

> This feature is currently disabled due to issues with the matrix-bot-sdk.

The `windautomat matrix login` command can be used to retrieve an access token for matrix using username and password.
