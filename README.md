# companion-module-barco-hdx

Bitfocus Companion module. Controls Barco HDX and HDF projectors over TCP.

See [HELP.md](./companion/HELP.md), [CHANGELOG.md](./companion/CHANGELOG.md) and [LICENSE](./LICENSE).

## Development

Requires Node.js 26 and Yarn 4 (via corepack).

```sh
yarn install
yarn format    # prettier
yarn test
yarn package   # build the module package
```

## Protocol

- [Network Communication Reference](https://github.com/bitfocus/companion/files/3046578/Network.Communication.Reference.Guide.pdf)
- [HDX series command list](https://github.com/bitfocus/companion/files/3046576/R5905447-02-HDXseries-ApolloCommandCatalog.pdf)
