# Barco HDX and HDF

Controls Barco HDX and HDF projectors over the network, on TCP port 43680.

## Actions

| Action       | What it does                          |
| ------------ | ------------------------------------- |
| Lamp control | Turns the lamp on or off              |
| Shutter      | Opens or closes the shutter           |
| Load layout  | Loads a layout saved on the projector |

**Load layout** needs the file name of the layout, exactly as it is saved on the projector. The name can contain variables.

If the projector refuses a command, the connection log shows a warning.

## Upgrading from version 1

Load layout used to send a number. It now sends the text as a layout name, so check these buttons.
