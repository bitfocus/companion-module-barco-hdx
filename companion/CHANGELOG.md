# Changelog

All notable changes to this module are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this module uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [2.0.0]

Requires Companion 5.1 or later. Existing lamp and shutter buttons keep working.

### Added

- The connection log shows when the projector refuses a command.
- Hostnames can be used as the address.

### Changed

- Moved to the current Companion module API.

### Fixed

- Load layout sends the name of the layout, as Barco's command list describes. It used to send a number, so check buttons that use it.

## [1.1.6]

- Last release for Companion 2.
